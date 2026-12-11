"use client";

import { useActionState } from "react";
import { KirimPesan } from "@/app/action";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import Tombolkirim from "./TombolKirim";
import { toast } from "sonner";



export default function FormBukuTamu () {
    async function kirimDanBeritahu(stateSebelum,formData){
        const hasil = await KirimPesan(stateSebelum,formData);
        if(hasil.berhasil) {
            toast.success(hasil.berhasil);
        }
        return hasil;
    }
    const [state,formAction] = useActionState (kirimDanBeritahu,{});


    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="nama">Nama</Label>
                <Input id="nama" name="nama" defaultValue={state.nama} placeholder="Contoh:Budi Santoso"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="pesan">pesan</Label>
                <Textarea id="pesan" name="pesan" defaultValue={state.pesan} rows={4} maxLength={300} placeholder="Tulis Kesan atau Sapaanmu"/>
            </div>

             <Tombolkirim teks="kirim pesan"/>
            {state.error && <p className="text-sm text-aksen">{state.error}</p>}
            {state.berhasil && <p className="text-sm font-medium text-primary">{state.berhasil}</p>}
           
        </form>
    )
}