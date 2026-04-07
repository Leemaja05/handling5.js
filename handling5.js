const validasiUmur = (umur) => {
    try {
        if (umur < 18){
            throw new Error ("Umur belum mencukupi")
            
        }
        console.log("Akses diberikan")
    } catch (error) {
        console.log(error.message)
    }
}

validasiUmur(18);