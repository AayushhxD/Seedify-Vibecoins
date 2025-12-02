pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title VibeEscrow
 * @notice Escrow contract for VibeForge project milestone payouts
 * @dev Handles deposits, voting, and reward distribution for tile contributions
 */
contract VibeEscrow is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    // Structs
    struct Project {
        address creator;
        address rewardToken;
        uint256 totalReward;
        uint256 remainingReward;
        uint256 deadline;
        bool active;
    }

    struct Tile {
        bytes32 projectId;
        uint256 reward;
        address acceptedContributor;
        bool completed;
    }

    struct Submission {
        bytes32 tileId;
        address contributor;
        uint256 aiScore; // Scaled by 100 (e.g., 85 = 0.85)
        uint256 voteWeight;
        bool approved;
    }

    // State
    mapping(bytes32 => Project) public projects;
    mapping(bytes32 => Tile) public tiles;
    mapping(bytes32 => Submission) public submissions;
    mapping(bytes32 => mapping(address => uint256)) public votes; // tileId => voter => stake

    uint256 public constant AI_THRESHOLD = 85; // 0.85 scaled by 100
    uint256 public constant VOTE_THRESHOLD = 100 ether; // Minimum votes to auto-approve
    uint256 public platformFee = 250; // 2.5% in basis points
    address public feeRecipient;

    // Events
    event ProjectCreated(bytes32 indexed projectId, address indexed creator, uint256 totalReward);
    event TileCreated(bytes32 indexed tileId, bytes32 indexed projectId, uint256 reward);
    event SubmissionCreated(bytes32 indexed submissionId, bytes32 indexed tileId, address contributor);
    event SubmissionScored(bytes32 indexed submissionId, uint256 aiScore);
    event VoteCast(bytes32 indexed submissionId, address indexed voter, uint256 amount);
    event PayoutReleased(bytes32 indexed tileId, address indexed contributor, uint256 amount);
    event ProjectCancelled(bytes32 indexed projectId, uint256 refundAmount);

    constructor(address _feeRecipient) Ownable(msg.sender) {
        feeRecipient = _feeRecipient;
    }

    // Project Management
    function createProject(
        bytes32 projectId,
        address rewardToken,
        uint256 totalReward,
        uint256 deadline
    ) external nonReentrant {
        require(projects[projectId].creator == address(0), "Project exists");
        require(deadline > block.timestamp, "Invalid deadline");
        require(totalReward > 0, "Invalid reward");

        IERC20(rewardToken).safeTransferFrom(msg.sender, address(this), totalReward);

        projects[projectId] = Project({
            creator: msg.sender,
            rewardToken: rewardToken,
            totalReward: totalReward,
            remainingReward: totalReward,
            deadline: deadline,
            active: true
        });

        emit ProjectCreated(projectId, msg.sender, totalReward);
    }

    function createTile(
        bytes32 tileId,
        bytes32 projectId,
        uint256 reward
    ) external {
        Project storage project = projects[projectId];
        require(project.creator == msg.sender, "Not creator");
        require(project.active, "Project inactive");
        require(reward <= project.remainingReward, "Insufficient funds");
        require(tiles[tileId].projectId == bytes32(0), "Tile exists");

        tiles[tileId] = Tile({
            projectId: projectId,
            reward: reward,
            acceptedContributor: address(0),
            completed: false
        });

        emit TileCreated(tileId, projectId, reward);
    }

    // Submission & Voting
    function submitWork(bytes32 submissionId, bytes32 tileId) external {
        Tile storage tile = tiles[tileId];
        require(tile.projectId != bytes32(0), "Tile not found");
        require(!tile.completed, "Tile completed");
        require(submissions[submissionId].contributor == address(0), "Submission exists");

        submissions[submissionId] = Submission({
            tileId: tileId,
            contributor: msg.sender,
            aiScore: 0,
            voteWeight: 0,
            approved: false
        });

        emit SubmissionCreated(submissionId, tileId, msg.sender);
    }

    function recordAIScore(bytes32 submissionId, uint256 score) external onlyOwner {
        require(score <= 100, "Invalid score");
        submissions[submissionId].aiScore = score;
        emit SubmissionScored(submissionId, score);

        // Auto-approve if AI score meets threshold
        if (score >= AI_THRESHOLD) {
            _checkAutoApproval(submissionId);
        }
    }

    function vote(
        bytes32 submissionId,
        address rewardToken,
        uint256 amount
    ) external nonReentrant {
        Submission storage submission = submissions[submissionId];
        require(submission.contributor != address(0), "Submission not found");
        require(!submission.approved, "Already approved");

        IERC20(rewardToken).safeTransferFrom(msg.sender, address(this), amount);
        
        votes[submissionId][msg.sender] += amount;
        submission.voteWeight += amount;

        emit VoteCast(submissionId, msg.sender, amount);

        _checkAutoApproval(submissionId);
    }

    function _checkAutoApproval(bytes32 submissionId) internal {
        Submission storage submission = submissions[submissionId];
        
        if (
            submission.aiScore >= AI_THRESHOLD &&
            submission.voteWeight >= VOTE_THRESHOLD &&
            !submission.approved
        ) {
            submission.approved = true;
            _releasePayout(submissionId);
        }
    }

    // Payout
    function approvePayout(bytes32 submissionId) external {
        Submission storage submission = submissions[submissionId];
        Tile storage tile = tiles[submission.tileId];
        Project storage project = projects[tile.projectId];

        require(
            msg.sender == project.creator || msg.sender == owner(),
            "Not authorized"
        );
        require(!submission.approved, "Already approved");

        submission.approved = true;
        _releasePayout(submissionId);
    }

    function _releasePayout(bytes32 submissionId) internal {
        Submission storage submission = submissions[submissionId];
        Tile storage tile = tiles[submission.tileId];
        Project storage project = projects[tile.projectId];

        require(!tile.completed, "Already paid");

        uint256 fee = (tile.reward * platformFee) / 10000;
        uint256 payout = tile.reward - fee;

        tile.completed = true;
        tile.acceptedContributor = submission.contributor;
        project.remainingReward -= tile.reward;

        IERC20(project.rewardToken).safeTransfer(submission.contributor, payout);
        if (fee > 0) {
            IERC20(project.rewardToken).safeTransfer(feeRecipient, fee);
        }

        emit PayoutReleased(submission.tileId, submission.contributor, payout);
    }

    // Admin
    function cancelProject(bytes32 projectId) external {
        Project storage project = projects[projectId];
        require(
            msg.sender == project.creator || msg.sender == owner(),
            "Not authorized"
        );
        require(project.active, "Already inactive");

        project.active = false;
        uint256 refund = project.remainingReward;
        project.remainingReward = 0;

        if (refund > 0) {
            IERC20(project.rewardToken).safeTransfer(project.creator, refund);
        }

        emit ProjectCancelled(projectId, refund);
    }

    function setFee(uint256 newFee) external onlyOwner {
        require(newFee <= 1000, "Fee too high"); // Max 10%
        platformFee = newFee;
    }

    function setFeeRecipient(address newRecipient) external onlyOwner {
        feeRecipient = newRecipient;
    }
}
