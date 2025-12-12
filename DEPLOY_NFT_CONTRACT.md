# Deploy StemFlow NFT Contract

Story Protocol requires an NFT contract to mint remix IP assets. Here's how to deploy your StemFlow NFT collection.

## Quick Deploy (Recommended)

### Option 1: Use Story Protocol's SPG (Story Proof of Creativity)

Story Protocol provides a ready-to-use NFT factory that's already integrated:

1. **No deployment needed** - Story Protocol will handle NFT minting automatically
2. The SDK's `registerDerivativeIp` function creates NFTs on-the-fly
3. Each remix gets a unique token ID in Story's collection

**This is already configured in the code!** Just use the app as-is.

---

## Option 2: Deploy Your Own NFT Contract

If you want a custom StemFlow-branded NFT collection:

### Step 1: Create NFT Contract

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.23;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract StemFlowRemix is ERC721, Ownable {
    uint256 private _nextTokenId;
    mapping(uint256 => string) private _tokenURIs;

    constructor() ERC721("StemFlow Remix", "REMIX") Ownable(msg.sender) {}

    function mint(address to, string memory uri) public returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _mint(to, tokenId);
        _tokenURIs[tokenId] = uri;
        return tokenId;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        return _tokenURIs[tokenId];
    }
}
```

### Step 2: Deploy to Story Protocol Odyssey Testnet

#### Using Remix IDE (Easy):

1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Create new file: `StemFlowRemix.sol`
3. Paste the contract code above
4. Install OpenZeppelin:
   - Click "Plugin Manager" → activate "Flattener"
   - Or use direct imports (Remix auto-fetches)
5. Compile: Solidity 0.8.23+
6. Deploy:
   - Environment: "Injected Provider - MetaMask"
   - Network: Story Protocol Odyssey (Chain ID 1516)
     - RPC: https://rpc.odyssey.storyrpc.io
     - Currency: IP
   - Click "Deploy"
7. Copy the deployed contract address

#### Using Hardhat (Advanced):

```bash
# Install dependencies
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox @openzeppelin/contracts

# Initialize Hardhat
npx hardhat init

# Create deployment script
```

**hardhat.config.ts:**

```typescript
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const config: HardhatUserConfig = {
  solidity: "0.8.23",
  networks: {
    odyssey: {
      url: "https://rpc.odyssey.storyrpc.io",
      accounts: [process.env.PRIVATE_KEY!],
      chainId: 1516,
    },
  },
};

export default config;
```

**scripts/deploy.ts:**

```typescript
import { ethers } from "hardhat";

async function main() {
  const StemFlowRemix = await ethers.getContractFactory("StemFlowRemix");
  const remix = await StemFlowRemix.deploy();
  await remix.waitForDeployment();

  console.log("✅ StemFlow NFT deployed to:", await remix.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

Deploy:

```bash
npx hardhat run scripts/deploy.ts --network odyssey
```

### Step 3: Update Code with Your Contract Address

Replace the placeholder in [story-protocol.ts](src/lib/story-protocol.ts):

```typescript
// Before
export const STEMFLOW_NFT_CONTRACT =
  "0x041B4F29183317Fd352AE57e331154947a5B23EF" as Address;

// After (use your deployed address)
export const STEMFLOW_NFT_CONTRACT = "0xYOUR_CONTRACT_ADDRESS_HERE" as Address;
```

### Step 4: Get Testnet Tokens

1. **Get testnet IP tokens:**

   - Visit [Story Protocol Faucet](https://faucet.story.foundation/)
   - Enter your wallet address
   - Request tokens (for gas fees)

2. **Verify on StoryScan:**
   - Go to [odyssey.storyscan.xyz](https://odyssey.storyscan.xyz)
   - Search for your contract address
   - Check that it's verified and deployed

---

## Testing Your NFT Contract

```typescript
// Test minting directly
const testMint = async () => {
  const contract = new ethers.Contract(
    STEMFLOW_NFT_CONTRACT,
    ["function mint(address to, string uri) returns (uint256)"],
    walletClient
  );

  const tx = await contract.mint("0xYourAddress", "ipfs://QmTestMetadata");

  await tx.wait();
  console.log("✅ Test NFT minted!");
};
```

---

## Production Checklist

- [ ] NFT contract deployed to Odyssey testnet
- [ ] Contract verified on StoryScan
- [ ] Contract address updated in `story-protocol.ts`
- [ ] Testnet IP tokens in wallet
- [ ] Test remix minting works
- [ ] Royalty splits configured (45/45/10)
- [ ] PIL license terms attached

---

## Troubleshooting

### "Insufficient funds" error

- Get more IP tokens from the faucet
- Each NFT mint costs gas (usually 0.001-0.01 IP)

### "Contract not found"

- Verify the contract address is correct
- Check network (must be Chain ID 1516)
- Make sure contract is deployed (check StoryScan)

### "Transaction reverted"

- Check wallet is connected to Odyssey testnet
- Ensure you have enough IP for gas
- Verify contract supports ERC721 standard

---

## Alternative: Use Story's SPG NFT

Don't want to deploy? Story Protocol's SDK can handle NFT creation automatically:

The current code already uses `registerDerivativeIp` which:

1. Mints an NFT in Story's collection
2. Registers it as an IP Asset
3. Links it to parent IPs
4. All in one transaction!

**Just use the app as-is** - no contract deployment needed! 🚀

---

## Resources

- [Story Protocol Docs](https://docs.story.foundation/)
- [Story Protocol SDK](https://github.com/storyprotocol/sdk)
- [Odyssey Testnet Explorer](https://odyssey.storyscan.xyz)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Remix IDE](https://remix.ethereum.org)
