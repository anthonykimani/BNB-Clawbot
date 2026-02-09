// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IAgentVault {
    event AgentAction(
        address indexed agent,
        string protocol,
        string action,
        address target,
        bytes data,
        uint256 value,
        bytes result
    );

    function execute(
        string calldata protocol,
        string calldata action,
        address target,
        uint256 value,
        bytes calldata data
    ) external returns (bytes memory result);
}
