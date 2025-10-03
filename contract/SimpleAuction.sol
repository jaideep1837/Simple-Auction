// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleAuction {
    address public owner;
    address public highestBidder;
    uint public highestBid;
    uint public auctionEndTime;
    bool public ended;

    mapping(address => uint) public pendingReturns;

    // Events
    event NewHighestBid(address indexed bidder, uint amount);
    event AuctionEnded(address winner, uint amount);

    // Constructor sets auction duration in seconds
    constructor(uint _biddingTimeInSeconds) {
        owner = msg.sender;
        auctionEndTime = block.timestamp + _biddingTimeInSeconds;
    }

    // Function 1: Place a bid
    function bid() external payable {
        require(block.timestamp < auctionEndTime, "Auction already ended");
        require(msg.value > highestBid, "Bid not high enough");

        // Return funds to the previous highest bidder
        if (highestBid != 0) {
            pendingReturns[highestBidder] += highestBid;
        }

        highestBidder = msg.sender;
        highestBid = msg.value;
        emit NewHighestBid(msg.sender, msg.value);
    }

    // Function 2: End the auction and send funds to the owner
    function endAuction() external {
        require(msg.sender == owner, "Only owner can end auction");
        require(block.timestamp >= auctionEndTime, "Auction not yet ended");
        require(!ended, "Auction already ended");

        ended = true;
        emit AuctionEnded(highestBidder, highestBid);

        // Transfer highest bid to the owner
        payable(owner).transfer(highestBid);
    }

    // Optional: Withdraw for overbid participants
    function withdraw() external {
        uint amount = pendingReturns[msg.sender];
        require(amount > 0, "No funds to withdraw");

        pendingReturns[msg.sender] = 0;
        payable(msg.sender).transfer(amount);
    }
}