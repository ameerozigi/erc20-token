import { useState } from "react";
import { ethers } from "ethers";
import MyTokenABI from "./MyTokenABI.json";

const CONTRACT_ADDRESS = "PASTE_DEPLOYED_CONTRACT_ADDRESS";

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);

  async function connectWallet() {
    if (!window.ethereum) return alert("Install MetaMask!");

    const [selectedAccount] = await window.ethereum.request({ method: "eth_requestAccounts" });
    setAccount(selectedAccount);
  }

  async function getBalance() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, MyTokenABI, provider);
    const bal = await contract.balanceOf(account);
    setBalance(ethers.formatUnits(bal, 18));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>MyToken DApp</h1>
      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Connected: {account}</p>
          <button onClick={getBalance}>Check Balance</button>
          {balance && <p>Balance: {balance} MTK</p>}
        </>
      )}
    </div>
  );
}

export default App;
