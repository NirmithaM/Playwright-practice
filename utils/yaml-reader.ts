import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';

//readYamlFile<T>() is generic, so each YAML file can be loaded with its own TypeScript type.
export function readYamlFile<T>(relativePath: string): T {
    const filePath = resolve(process.cwd(), relativePath);

    const fileContent = readFileSync(filePath, 'utf8');

    return parse(fileContent) as T;
}