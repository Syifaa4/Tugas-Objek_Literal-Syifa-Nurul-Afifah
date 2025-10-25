//2. Mengelompokkan data tersebut berdasarkan Negara Pemenang,
var motoGP = [
    {
        circuit: 'Losail',
        location: 'Qatar',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    },
    {
        circuit: 'Autodromo',
        location: 'Argentine',
        winner: {
            firstName: 'Cal',
            lastName: 'Crutchlow',
            country: 'UK'
        }   
    },
    {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'Valentino',
            lastName: 'Rossi',
            country: 'Italy' 
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }        
    }
]

function groupMotoGPByCountry(events){
    const result = {}; //Tempat menyimpan hasil akhir

    for (let i = 0; i < events.length; i++){
        const event = events[i];
        if (!event || !event.winner) continue;

        const winner = event.winner;
        const country = winner.country || 'Unknown';
        const fullName = `${winner.firstName} ${winner.lastName}`;
        const winlocation = `${event.circuit}, ${event.location}`;

        //Jika negara belum ada di result, buat terlebihd ahulu
        if (!result[country]) {
            result[country] = {
                winningCircuits: [],
                totalwin: 0
            };
        }

        // Tambah data kemenangan
        result[country].winningCircuits.push({
            name: fullName,
            winlocation: winlocation
        });

        //Tambah total kemenangan negara tsb
        result[country].totalwin++;
    }
    return result;
}

const hasilakhir = groupMotoGPByCountry(motoGP)
console.log(JSON.stringify(hasilakhir, null, 2));
