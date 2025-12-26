// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "hardhat/console.sol";

contract Counter {
    uint public counter ;
    address public owner ;

    event CountInc(address indexed sender , uint counter);

    constructor(){
        owner = msg.sender;
    }

    function count() public {
        counter ++;
        console.log("Now , count is :",counter);
        emit CountInc(msg.sender,counter);
    }

    function getCount() public view returns(uint){
        return counter;
    }
}