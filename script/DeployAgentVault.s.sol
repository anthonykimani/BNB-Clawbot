// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import { Script } from "forge-std/Script.sol";
import { AgentVault } from "../contracts/AgentVault.sol";

contract DeployAgentVault is Script {
    function run() external returns (AgentVault vault) {
        address owner = vm.envAddress("VAULT_OWNER");

        vm.startBroadcast();
        vault = new AgentVault(owner);
        vm.stopBroadcast();
    }
}
