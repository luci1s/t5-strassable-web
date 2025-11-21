import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import NavigationMenu from "@/components/navigation-menu";

function AppConnectPage() {
  const [ip, setIp] = useState<string | null>(null);
  (window as any).bridge.startWs();

  useEffect(() => {
    const getLocalIp = async () => {
      setIp(await (window as any).electronAPI.getIpEncrypted());
    };
    void getLocalIp();
  }, []);

  if (!ip) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <NavigationMenu />

      <div className="flex w-full">
        <QRCode
          size={256}
          value={ip}
          viewBox={`0 0 256 256`}
          className="shadow-md rounded-lg"
        />
      </div>
    </>
  );
}

export const Route = createFileRoute("/app-connect")({
  component: AppConnectPage,
});
