import { IframeMessageProxy } from 'iframe-message-proxy';

// abre o canal com o Portal BLiP
IframeMessageProxy.listen();

const btn = document.getElementById('btn');
const out = document.getElementById('out');

btn.onclick = async () => {
  const { response } = await IframeMessageProxy.sendMessage({
    action: 'SEND_COMMAND',
    content: {
      destination: 'BLIP_SERVICE',
      command: {
        id: crypto.randomUUID(),
        method: 'get',
        uri: '/resources'
      }
    }
  });

  out.innerText = JSON.stringify(response, null, 2);
};
