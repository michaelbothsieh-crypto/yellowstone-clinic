import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const resources = {
    "logo.png": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=200&auto=format&fit=crop", // Medical Cross/Health abstract
    "hero.jpg": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop", // Modern Clinic Interior
};

const downloadImage = (url, filename) => {
    return new Promise((resolve, reject) => {
        const filePath = path.join(__dirname, '../public/images', filename);
        const file = fs.createWriteStream(filePath);

        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`Success: ${filename}`);
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(filename, () => { }); // Delete the file async. (But we need the correct path)
            reject(err);
        });
    });
};

const main = async () => {
    const imagesDir = path.join(__dirname, '../public/images');
    if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
        console.log('Created public/images directory');
    }

    console.log('Starting asset downloads...');

    const downloads = Object.entries(resources).map(([filename, url]) => {
        if (!url || url === "URL_HERE") return Promise.resolve();
        return downloadImage(url, filename).catch(err => console.error(`Error downloading ${filename}: ${err.message}`));
    });

    await Promise.all(downloads);
    console.log('Asset setup complete.');
};

main();
