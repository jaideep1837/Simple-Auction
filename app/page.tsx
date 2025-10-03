'use client'
import React, { useState } from "react";
import { WalletButton } from "@vechain/dapp-kit-react";

const App: React.FC = () => {
  // State variables
  const [bidAmount, setBidAmount] = useState("");
  const [userAddress, setUserAddress] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-800 space-y-8">
      <h1 className="text-3xl font-bold">Simple Auction Frontend</h1>
      <WalletButton/>
      {/* Place a Bid */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Place a Bid</h2>
        <input
          type="number"
          placeholder="Bid Amount (ETH)"
          value={bidAmount}
          onChange={(e) => setBidAmount(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-green-500 text-white rounded hover:bg-green-600">
          Place Bid
        </button>
      </div>

      {/* End Auction */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">End Auction</h2>
        <button className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          End Auction
        </button>
      </div>

      {/* Withdraw Overbid */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Withdraw Overbid</h2>
        <input
          type="text"
          placeholder="Your Address"
          value={userAddress}
          onChange={(e) => setUserAddress(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
          Withdraw
        </button>
      </div>

      {/* Auction Info */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Auction Info</h2>
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Get Highest Bid
        </button>
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Get Highest Bidder
        </button>
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Get Auction End Time
        </button>
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Check if Auction Ended
        </button>
      </div>
    </div>
  );
};

export default App;
