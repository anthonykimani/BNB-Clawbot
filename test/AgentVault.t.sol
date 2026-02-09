// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import { Test } from "forge-std/Test.sol";
import { AgentVault } from "../contracts/AgentVault.sol";

contract AgentVaultTest is Test {
    AgentVault private vault;

    function setUp() external {
        vault = new AgentVault(address(this));
    }

    function testOwnerCanPauseAndUnpause() external {
        vault.setPaused(true);
        assertTrue(vault.paused());

        vault.setPaused(false);
        assertFalse(vault.paused());
    }

    function testSetAllowlist() external {
        address target = address(0xBEEF);
        bytes4 selector = bytes4(keccak256("transfer(address,uint256)"));

        vault.setAllowedTarget(target, true);
        vault.setAllowedSelector(selector, true);

        assertTrue(vault.allowedTargets(target));
        assertTrue(vault.allowedSelectors(selector));
    }

    function testExecuteAllowsEmptyDataForValueTransfer() external {
        address target = address(0xBEEF);
        vault.setAllowedTarget(target, true);

        vm.deal(address(vault), 1 ether);

        uint256 targetBalanceBefore = target.balance;
        vault.execute("generic", "transfer", target, 0.1 ether, "");
        uint256 targetBalanceAfter = target.balance;

        assertEq(targetBalanceAfter - targetBalanceBefore, 0.1 ether);
    }
}
