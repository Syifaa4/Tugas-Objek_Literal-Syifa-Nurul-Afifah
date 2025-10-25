//1. Menampilkan hasil output berupa nama dan nilai siswa yang paling besar
let studentsScore = [
    {
        name : 'Andi',
        score : 90
    },
    {
        name : 'Rudi',
        score : 80
    },
    {
        name : 'Dira',
        score : 100
    },
]

let bestStudent ="";
let scoreTertinggi = 0;

for (let i = 0; i < studentsScore.length; i++){
    let student = studentsScore[i];

    if (student.score > scoreTertinggi){
        scoreTertinggi = student.score;
        bestStudent = student.name;
    }
}

console.log(`Nilai siswa yang paling besar diraih oleh ${bestStudent} dengan perolehan nilai sebesar ${scoreTertinggi}.`);