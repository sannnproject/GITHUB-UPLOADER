"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

export function StartupPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Register Service Worker for PWA
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").then(
          (registration) => {
            console.log("Service Worker registration successful with scope: ", registration.scope)
          },
          (err) => {
            console.log("Service Worker registration failed: ", err)
          }
        )
      })
    }

    // Show popup unless autostart=1 is specified
    const params = new URLSearchParams(window.location.search)
    if (params.get("autostart") !== "1") {
      const timer = setTimeout(() => setIsOpen(true), 0)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold">Gabung Saluran Pengembang!</DialogTitle>
          <DialogDescription className="text-center">
            Dapatkan update terbaru dan bergabung dengan komunitas kami. Proyek ini bersifat{" "}
            <span className="font-semibold text-foreground">Open Source</span> dan kode sumbernya tersedia secara publik di GitHub.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col sm:flex-col gap-2">
          <Button 
            asChild
            className="w-full bg-green-600 hover:bg-green-700 text-white" 
          >
            <a
              href="https://whatsapp.com/channel/0029Vb7vOOyLY6cyTRQF1M06"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
            >
              Gabung Saluran WhatsApp
            </a>
          </Button>
          <Button
            asChild
            variant="secondary"
            className="w-full"
          >
            <a
              href="https://github.com/sannnproject/GITHUB-UPLOADER"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
            >
              <Github className="mr-2 h-4 w-4" />
              Lihat Repository Open Source
            </a>
          </Button>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => setIsOpen(false)}
          >
            Nanti Saja
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
