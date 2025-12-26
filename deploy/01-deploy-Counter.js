const { network } = require("hardhat");
const { developmentChains,BLOCKCONFIRMATIONS } = require("../helper-hardhat-config");


module.exports = async ({getNamedAccounts,deployments}) => {
    const firstAccount = (await getNamedAccounts()).firstAccount;//对应hardhat.config.js中namedAccounts下的firstAccount
    console.log("firstAccount:",firstAccount );
    let confirmations ;
    if(developmentChains.includes(network.name)){
        confirmations = 0;
    }else{
        confirmations = BLOCKCONFIRMATIONS;
    }

    const {deploy} = deployments; // 相当于 const deploy = deployments.deploy 只取 deployments 下deploy的值;
    const counter = await deploy("Counter",{
        from:firstAccount,//FundMe 合约构造函数参数
        log:true,//是否在控制台打印日志
        waitConfirmations: confirmations || 1,//等待区块确认数 默认1
    }); 
    // remove developments directory or add --reset to hardhat deploy command to see changes in deployments
    console.log("contractAddress:",counter.address);
    if(network.config.chainId == 11155111 && process.env.ETHERSCANE_API_KEY){
        await hre.run("verify:verify",{
        address: counter.address,
        ConstructorArguments:[],});
    }else{
        console.log("verification skipped..");
    }

};

module.exports.tags = ["all","counter"];
