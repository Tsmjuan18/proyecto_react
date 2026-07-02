import { storage } from "./firebase";

import {

    ref,

    uploadBytes,

    getDownloadURL

} from "firebase/storage";



export const subirArchivo = async (archivo) => {

    const nombre = Date.now() + "-" + archivo.name;

    const referencia = ref(storage, "archivos/" + nombre);

    await uploadBytes(referencia, archivo);

    const url = await getDownloadURL(referencia);

    return url;

};