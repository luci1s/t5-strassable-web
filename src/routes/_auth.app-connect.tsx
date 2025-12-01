import { createFileRoute } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";

function AppConnectPage() {
  // const [ip, setIp] = useState<string|null>(null);
  // const [type, setType] = useState<'send'|'receive'|null>(null);
  // (window as any).bridge.startWs();
  //
  // useEffect(() => {
  //   const getLocalIp = async () => {
  //     setIp(await (window as any).electronAPI.getIpEncrypted());
  //   }
  //   void getLocalIp();
  //
  //   (window as any).bridge.receiveWsMessage(async (data) => {
  //     await importAllData(data);
  //   });
  // }, []);
  //
  // const handleSend = async () => {
  //   setType('receive');
  //   const data = await exportAllData();
  //   await (window as any).bridge.sendWsMessage('softwareToApp', data);
  // };
  //
  // const handleReceive = async () => {
  //   setType('receive');
  //   await (window as any).bridge.sendWsMessage('appToSoftware');
  // };
  //
  // if (!ip) {
  //   return (
  //       <div className="flex items-center justify-center h-screen text-xl font-semibold">
  //         Loading...
  //       </div>
  //   );
  // }

  return (
      <>
        <NavigationMenu />

        <div className="flex flex-col items-center w-full mt-10 gap-6">

          {/*/!* Title *!/*/}
          {/*<h1 className="text-3xl font-bold text-gray-800">*/}
          {/*  Connexion à l’application*/}
          {/*</h1>*/}

          {/*/!* QR Code Card *!/*/}
          {/*<div className="bg-white shadow-xl rounded-2xl p-6">*/}
          {/*  <QRCode*/}
          {/*      size={256}*/}
          {/*      value={ip}*/}
          {/*      viewBox={`0 0 256 256`}*/}
          {/*      className="rounded-lg"*/}
          {/*  />*/}
          {/*</div>*/}

          {/*/!* Status badge *!/*/}
          {/*<div*/}
          {/*    className={`*/}
          {/*  px-4 py-2 rounded-full text-white font-semibold text-sm shadow */}
          {/*  ${type === 'receive' ? 'bg-green-600' : 'bg-blue-600'}*/}
          {/*`}*/}
          {/*>*/}
          {/*  {type ? (type === 'receive' ? 'Données reçues' : 'En attente…') : 'Aucune action'}*/}
          {/*</div>*/}

          {/*/!* Buttons *!/*/}
          {/*<div className="flex gap-4 mt-4">*/}
          {/*  <button*/}
          {/*      onClick={handleSend}*/}
          {/*      type="button"*/}
          {/*      className="*/}
          {/*    bg-blue-600 text-white font-medium px-6 py-3*/}
          {/*    rounded-xl shadow hover:bg-blue-700 transition*/}
          {/*  "*/}
          {/*  >*/}
          {/*    Envoyer*/}
          {/*  </button>*/}

          {/*  <button*/}
          {/*      onClick={handleReceive}*/}
          {/*      type="button"*/}
          {/*      className="*/}
          {/*    bg-green-600 text-white font-medium px-6 py-3*/}
          {/*    rounded-xl shadow hover:bg-green-700 transition*/}
          {/*  "*/}
          {/*  >*/}
          {/*    Recevoir*/}
          {/*  </button>*/}
          {/*</div>*/}

        </div>
      </>
  );
}

export const Route = createFileRoute("/_auth/app-connect")({
  component: AppConnectPage,
});
