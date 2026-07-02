import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({
    path: path.resolve(__dirname, 'qa.env'),
    override: true
});

export const ENV = {
    BASE_URL: process.env.BASE_URL!,
    USERNAME: process.env.USERNAME!,
    PASSWORD: process.env.PASSWORD!
};