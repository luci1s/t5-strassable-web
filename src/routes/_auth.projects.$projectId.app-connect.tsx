import { createFileRoute } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";
import {useEffect, useState} from "react";
import {io} from "socket.io-client";
import QRCode from "react-qr-code";
import type {SetupTransfer, WsResponse} from "@/types/socket-events.ts";

export const Route = createFileRoute("/_auth/projects/$projectId/app-connect")({
  component: AppConnectPage,
});

function AppConnectPage() {
  const socket = io('ws://localhost:80', {
      withCredentials: true,
  });
  const { projectId } = Route.useParams();

  const [qrData, setQrData] = useState<string|null>(null);
  const [type, setType] = useState<'APP_TO_SOFTWARE'|'SOFTWARE_TO_APP'|null>(null);
  const [canStart, setCanStart] = useState<boolean>(false);
  const [transferId, setTransferId] = useState<string|null>(null);

  const handleSetup = (type: 'APP_TO_SOFTWARE'|'SOFTWARE_TO_APP') => {
      setType(type);
      socket.emit('setupTransfer', {
          projectId,
          type,
      });
  }

  const handleStart = () => {
      if (!canStart) return;

      socket.emit('startTransfer', {
          transferId,
      });
  }

  useEffect(() => {
      socket.on('setupTransfer', (data: WsResponse<SetupTransfer>) => {
          if (data.success) {
              setTransferId(data.data?.transferId || null);
              const qrInfo = {
                  transferId: data.data?.transferId,
                  ip: data.data?.ip,
              };
              setQrData(JSON.stringify(qrInfo));
          } else {
              alert(`Erreur lors de la configuration du transfert : ${data.message}`);
          }
      });

      socket.on('transferCanStart', (data: WsResponse<null>) => {
          if (data.success) {
              setCanStart(true);
          } else {
              alert(`Erreur lors de la préparation du transfert : ${data.message}`);
          }
      });

      return () => {
          socket.off('setupTransfer');
          socket.off('transferCanStart');
      };
  }, []);

  return (
      <>
        <NavigationMenu projectId={projectId}/>

        <div className="flex flex-col items-center w-full mt-10 gap-6">

          {/*/!* Title *!/*/}
          <h1 className="text-3xl font-bold text-gray-800">
            Connexion à l’application
          </h1>

          {/*/!* QR Code Card *!/*/ type !== null && qrData !== null && (
            <div className="bg-white shadow-xl rounded-2xl p-6">
              <QRCode
                  size={256}
                  value={qrData}
                  viewBox={`0 0 256 256`}
                  className="rounded-lg"
              />
              <button
                  onClick={() => handleStart()}
                  type="button"
                  className="
                      bg-blue-600 text-white font-medium px-6 py-3
                      rounded-xl shadow hover:bg-blue-700 transition
                  "
                  disabled={!canStart}
              >
                  Commencer {type === 'SOFTWARE_TO_APP' ? 'l\'envoi' : 'la réception'}
              </button>
            </div>
            )}

          {/*/!* Buttons *!/*/ type === null && (
            <div className="flex gap-4 mt-4">
              <button
                  onClick={() => handleSetup('SOFTWARE_TO_APP')}
                  type="button"
                  className="
                    bg-blue-600 text-white font-medium px-6 py-3
                    rounded-xl shadow hover:bg-blue-700 transition
                  "
              >
                Envoyer
              </button>
              <button
                  onClick={() => handleSetup('APP_TO_SOFTWARE')}
                  type="button"
                  className="
                    bg-green-600 text-white font-medium px-6 py-3
                    rounded-xl shadow hover:bg-green-700 transition
                  "
              >
                Recevoir
              </button>
            </div>
          )}

        </div>
      </>
  );
}