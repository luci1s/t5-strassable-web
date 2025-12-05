import { createFileRoute } from "@tanstack/react-router";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import type { SetupTransfer, WsResponse } from "@/types/socket-events.ts";
import { connectSocket } from "@/stores/socket.ts";
import {
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@radix-ui/react-navigation-menu";
import { MapIcon, WifiSyncIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_auth/editor/$projectId/app-connect")({
  component: AppConnectPage,
});

function AppConnectPage() {
  const { projectId } = Route.useParams();
  const [qrData, setQrData] = useState<string | null>(null);
  const [type, setType] = useState<
    "APP_TO_SOFTWARE" | "SOFTWARE_TO_APP" | null
  >(null);
  const [canStart, setCanStart] = useState<boolean>(false);
  const [transferId, setTransferId] = useState<string | null>(null);
  const socket = connectSocket();

  const handleSetup = (type: "APP_TO_SOFTWARE" | "SOFTWARE_TO_APP") => {
    setType(type);
    socket.emit("setupTransfer", {
      projectId,
      type,
    });
  };

  const handleStart = () => {
    if (!canStart) return;

    socket.emit("startTransfer", {
      transferId,
    });
  };

  useEffect(() => {
    socket.on("setupTransfer", (data: WsResponse<SetupTransfer>) => {
      if (data.success) {
        setTransferId(data.data?.transferId || null);
        const qrInfo = {
          transferId: data.data?.transferId,
          ip: data.data?.ip,
          portWs: data.data?.portWs,
          portHttp: data.data?.portHttp,
        };
        setQrData(JSON.stringify(qrInfo));
      } else {
        alert(`Erreur lors de la configuration du transfert : ${data.message}`);
      }
    });

    socket.on("transferCanStart", (data: WsResponse<null>) => {
      if (data.success) {
        setCanStart(true);
      } else {
        alert(`Erreur lors de la préparation du transfert : ${data.message}`);
      }
    });

    return () => {
      socket.off("setupTransfer");
      socket.off("transferCanStart");
    };
  }, []);

  const mapUrl = `/editor/${projectId}/map`;
  const syncUrl = `/editor/${projectId}/app-connect`;
  return (
    <>
      {/* InnerNAvBar */}
      <header className="border-b px-4 md:px-6">
        <div className="flex h-16 items-center justify-center">
          {/* Menu centré */}
          <NavigationMenu>
            <NavigationMenuList className="gap-6">
              {/* Lien Map */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className="flex flex-row items-center gap-2 py-1.5 font-medium text-foreground hover:text-primary"
                  href={mapUrl}
                >
                  <MapIcon
                    aria-hidden="true"
                    className="text-muted-foreground/80"
                    size={16}
                  />
                  <span>Map</span>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Lien Sync */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className="flex-row items-center gap-2 py-1.5 font-medium text-foreground hover:text-primary"
                  href={syncUrl}
                >
                  <WifiSyncIcon
                    aria-hidden="true"
                    className="text-muted-foreground/80"
                    size={16}
                  />
                  <span>Sync avec le mobile</span>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>

      <div className="flex flex-col items-center w-full mt-10 gap-6">
        {/*/!* Title *!/*/}
        <h1 className="text-3xl font-bold text-gray-800">
          Connexion à l’application
        </h1>

        {
          /*/!* QR Code Card *!/*/ type !== null && qrData !== null && (
            <div className="bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center">
              <QRCode
                size={256}
                value={qrData}
                viewBox={`0 0 256 256`}
                className="rounded-lg mb-4"
              />
              <Button
                variant="outline"
                disabled={!canStart}
                onClick={handleStart}
                className="
                    bg-blue-600 text-white font-medium px-6 py-3
                    rounded-xl shadow hover:bg-blue-700 transition
                  "
              >
                Commencer{" "}
                {type === "SOFTWARE_TO_APP" ? "l'envoi" : "la réception"}
              </Button>
            </div>
          )
        }

        {
          /*/!* Buttons *!/*/ type === null && (
            <div className="flex gap-4 mt-4">
              <button
                onClick={() => handleSetup("SOFTWARE_TO_APP")}
                type="button"
                className="
                    bg-blue-600 text-white font-medium px-6 py-3
                    rounded-xl shadow hover:bg-blue-700 transition
                  "
              >
                Envoyer
              </button>
              <button
                onClick={() => handleSetup("APP_TO_SOFTWARE")}
                type="button"
                className="
                    bg-green-600 text-white font-medium px-6 py-3
                    rounded-xl shadow hover:bg-green-700 transition
                  "
              >
                Recevoir
              </button>
            </div>
          )
        }
      </div>
    </>
  );
}
