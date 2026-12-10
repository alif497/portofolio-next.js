import FormProyek from "@/components/FormProyek";
import { tambahProyek } from "../../action";
import { sudahMasuk } from "@/lib/pin";
import { Card,CardContent } from "@/components/ui/card";
import { redirect } from "next/navigation";

export const metadata= {
    title:"Tambah Proyek",
}

const proyekKosong = {id: "", judul: "", slug: "", kategori: "", minggu: "", deskripsi: "", fitur: [], gambar_url: ""};

export default async function TambahProyek() {
    if(!(await sudahMasuk())) {
        redirect("/kelola");
    }

    return(
        <main className="mx-auto w-full max-w-full-2xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary">Tambah Proyek</h1>
            <Card className="mt-6">
                <CardContent>
                    <FormProyek aksi={tambahProyek} 
                    proyek={proyekKosong} 
                    teksTombol="simpan Proyek"/>
                </CardContent>
            </Card>
        </main>
    );
}


