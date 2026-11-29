"use client";

import { useState } from "react";
import { Download, PlusSquare, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePWAInstall } from "@/hooks/use-pwa-install";

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => void install()}
        className="gap-2"
        aria-label="Install Aplikasi"
      >
        <Download className="h-4 w-4" />
        <span className="hidden sm:inline">Install App</span>
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowIOSGuide(true)}
          className="gap-2"
          aria-label="Install di iOS"
        >
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Install App</span>
        </Button>

        <Dialog open={showIOSGuide} onOpenChange={setShowIOSGuide}>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Install di iPhone / iPad</DialogTitle>
              <DialogDescription>
                Pasang githubupps ke layar utama agar dapat dibuka seperti aplikasi.
              </DialogDescription>
            </DialogHeader>
            <ol className="space-y-3 py-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Share className="h-4 w-4 shrink-0 text-foreground" />
                <span>
                  1. Ketuk tombol <strong className="text-foreground">Share</strong> di toolbar Safari.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <PlusSquare className="h-4 w-4 shrink-0 text-foreground" />
                <span>
                  2. Gulir ke bawah lalu pilih{" "}
                  <strong className="text-foreground">Add to Home Screen</strong>.
                </span>
              </li>
            </ol>
            <DialogFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowIOSGuide(false)}
              >
                Tutup
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return null;
}
