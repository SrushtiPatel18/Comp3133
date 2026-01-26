const fs = require('fs');
const csv = require('csv-parser');

if (fs.existsSync('canada.txt')) {
    fs.unlinkSync('canada.txt');
}

if (fs.existsSync('usa.txt')) {
    fs.unlinkSync('usa.txt');
}

const canadaStream = fs.createWriteStream('canada.txt');
const usaStream = fs.createWriteStream('usa.txt');

canadaStream.write('country,year,population\n');
usaStream.write('country,year,population\n');

fs.createReadStream('input_countries.csv')
    .pipe(csv())
    .on('data', (row) => {
        const country = row.country.toLowerCase();

        if (country === 'canada') {
            canadaStream.write(`${row.country},${row.year},${row.population}\n`);
        }

        if (country === 'united states') {
            usaStream.write(`${row.country},${row.year},${row.population}\n`);
        }
    })
    .on('end', () => {
        console.log('CSV file successfully processed');
    });
