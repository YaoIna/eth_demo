// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {SampleToken} from "../src/SampleToken.sol";

contract SampleTokenTest is Test {
    SampleToken internal token;
    address internal alice = address(0xA11CE);
    address internal bob = address(0xB0B);

    function setUp() public {
        token = new SampleToken(1_000_000 ether);
    }

    function testInitialMintToDeployer() public {
        assertEq(token.totalSupply(), 1_000_000 ether, "initial supply mismatch");
        assertEq(token.balanceOf(address(this)), 1_000_000 ether, "deployer balance mismatch");
    }

    function testTransferFlow() public {
        token.transfer(alice, 100 ether);
        vm.prank(alice);
        token.transfer(bob, 40 ether);

        assertEq(token.balanceOf(alice), 60 ether, "alice balance mismatch");
        assertEq(token.balanceOf(bob), 40 ether, "bob balance mismatch");
    }
}
