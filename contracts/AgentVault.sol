// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import { IAgentVault } from "./interfaces/IAgentVault.sol";

contract AgentVault is IAgentVault {
    address public owner;
    bool public paused;

    mapping(address => bool) public allowedTargets;
    mapping(bytes4 => bool) public allowedSelectors;

    event OwnerUpdated(address indexed previousOwner, address indexed newOwner);
    event Paused(bool enabled);
    event TargetAllowed(address indexed target, bool allowed);
    event SelectorAllowed(bytes4 indexed selector, bool allowed);

    modifier onlyOwner() {
        require(msg.sender == owner, "NOT_OWNER");
        _;
    }

    modifier notPaused() {
        require(!paused, "PAUSED");
        _;
    }

    constructor(address initialOwner) {
        require(initialOwner != address(0), "BAD_OWNER");
        owner = initialOwner;
        emit OwnerUpdated(address(0), initialOwner);
    }

    receive() external payable {}

    function setOwner(address newOwner) external onlyOwner {
        require(newOwner != address(0), "BAD_OWNER");
        emit OwnerUpdated(owner, newOwner);
        owner = newOwner;
    }

    function setPaused(bool enabled) external onlyOwner {
        paused = enabled;
        emit Paused(enabled);
    }

    function setAllowedTarget(address target, bool allowed) external onlyOwner {
        allowedTargets[target] = allowed;
        emit TargetAllowed(target, allowed);
    }

    function setAllowedSelector(bytes4 selector, bool allowed) external onlyOwner {
        allowedSelectors[selector] = allowed;
        emit SelectorAllowed(selector, allowed);
    }

    function execute(
        string calldata protocol,
        string calldata action,
        address target,
        uint256 value,
        bytes calldata data
    ) external override onlyOwner notPaused returns (bytes memory result) {
        require(allowedTargets[target], "TARGET_NOT_ALLOWED");
        if (data.length >= 4) {
            bytes4 selector = bytes4(data);
            require(allowedSelectors[selector], "SELECTOR_NOT_ALLOWED");
        }

        (bool ok, bytes memory res) = target.call{ value: value }(data);
        require(ok, "CALL_FAILED");

        emit AgentAction(msg.sender, protocol, action, target, data, value, res);
        return res;
    }

    function withdraw(address payable to, uint256 amount) external onlyOwner {
        require(to != address(0), "BAD_TO");
        require(amount <= address(this).balance, "INSUFFICIENT_BALANCE");
        to.transfer(amount);
    }
}
