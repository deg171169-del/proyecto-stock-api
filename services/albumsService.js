const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { Parser } = require('json2csv');

const fetchAndSaveAlbums = async () => {
    try {
        
        const response = await axios.get('https://jsonplaceholder.typicode.com/albums');
         
        const top15 = response.data.slice(0, 15);

        const fields = ['userId', 'id', 'title'];
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(top15);
  
        const filePath = path.join(__dirname, '../database/albums_15.csv');
        fs.writeFileSync(filePath, csv);

        return { csv, filePath };
    } catch (error) {
        throw error;
    }
};

module.exports = { fetchAndSaveAlbums };
