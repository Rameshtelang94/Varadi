import fs from 'fs';
import {parse} from 'csv-parse/sync';
        class DataProviders {
            static getLoginData() {
                const fileContent = fs.readFileSync('test-data/loginData.csv', 'utf-8');
                return parse(fileContent, { columns: true, skip_empty_lines: true });
            }
        }