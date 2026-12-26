// LithosNet 適配：packetver 20211103、wsProxy 5999、混淆關
export default {
  servers: [{
    display: "LithosNet",
    desc: "LithosNet driver RO mudlib",
    address: "127.0.0.1",
    port: 16900,
    version: 55,
    langtype: 0,
    packetver: 20211103,
    socketProxy: "ws://127.0.0.1:5999/",
    packetKeys: false,
    forceUseAddress: true,
  }],
};
