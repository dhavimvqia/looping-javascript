const prompt = require('prompt-sync')({ sigint: true });

let p = prompt("pilih: ")

    if ( p === "1"){
        for (let i = 0; i < 4; i++) process.stdout.write("Cerdas ");

    } else if ( p === "2"){
        for (let i = 0; i < 4; i++) {
        console.log("Cerdas");
        }

    }else if ( p === "3"){
        const a = ["A","B","C","D"]``
        for (let b of a)
            console.log(b + ". Cerdas")

    }else if ( p === "4"){
        let jumlah = 0;
        for (let i = 1;  i <= 5; i++) {
            jumlah += i
        }
        console.log("1 2 3 4 5 =" + jumlah)
        
    }else if ( p === "5"){
        let ju = 0;
        for (let i = 1; i <= 5; i++) {
            ju += i;
        }
        console.log ("1 +2 +3 + 4 + 5 = " + ju)
    }else if ( p === "6"){
        const soal6 = ["1", "2", "3", "4", "5", "-+", "15"];
        for (let item of soal6)
        console.log(item);
    
    }else if ( p === "7"){
        let po = 0
        for ( let i = 1; i <= 5; i += 2) {
            po += i
        }
        console.log("1 + 3 + 5 =" + po)

    }else if ( p === "8"){
        let bi = 0
        let i = 2
        while (i <= 10){
            bi += 1
            i += 2
        }
        console.log("2 + 4 + 6 + 8 + 10 =" + bi)

    } else if ( p === "9"){
        for (let i = 1; i <= 5; i++) {
        let e = "";
        for (let d = 1; d <= 5; d++) 
            e += d;
        console.log(e);
        }
    } else if ( p === "10"){
        for (let i = 1; i <= 5; i++) {
        let e = "";
        for (let d = 1; d <= 5; d++) 
            e += "a";
        console.log(e);
        }
    } else if ( p === "11"){
        let e = "";
        for (let d = 1; d <= 5; d++) {
            e += "*";
        }
        console.log(e);
    } else if( p === "12"){
        for (let i = 1; i <= 5; i++) {
        let e = "";
        for (let d = i; d <= 5; d++) 
            e += "*";
        console.log(e);
        }
    }else if ( p === "13"){
        for (let i = 1; i <= 5; i++) {
        console.log("*".repeat(i));
            }
        for (let i = 4; i >= 1; i--) {
         console.log("*".repeat(i));
            }   
    }else if ( p === "14"){
        for (let i = 1; i <= 4; i++) {
         console.log("*".repeat(i));
        }
         console.log("*".repeat(7));
        for (let i = 4; i >= 1; i--) {
         console.log("*".repeat(i));
}
    }else if ( p === "15"){
        let tinggi15 = 5;
        for (let i = 1; i <= tinggi15; i++) {
         let spasi = " ".repeat(tinggi15 - i);
         let bintang = "*".repeat(2 * i - 1);
         console.log(spasi + bintang);
    }

    }else if ( p === "16"){
        let tinggi15 = 5;

        for (let i = 1; i <= tinggi15; i++) {
    let baris = "";

    // spasi
    for (let j = tinggi15; j > i; j--) {
        baris += " ";
    }

    // bintang
    for (let k = 1; k <= (2 * i - 1); k++) {
        baris += "*";
    }

    console.log(baris);
}

 tinggi15 = 5;

        for (let i = tinggi15; i >= 1; i--) {
    let baris = "";

    // spasi
    for (let j = tinggi15; j > i; j--) {
        baris += " ";
    }

    // bintang
    for (let k = 1; k <= (2 * i - 1); k++) {
        baris += "*";
    }

    console.log(baris);
    }
}else if(p === "17"){
    let huruf = ["a", "b", "c", "d", "e"];
    for (let i = 0; i < huruf.length; i++) {
     let baris = "";
     for (let j = 0; j < 5; j++) {
     baris += huruf[i];
  }
     console.log(baris);
}
}