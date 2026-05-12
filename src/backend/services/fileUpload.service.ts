import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export async function saveUploadFile(file: File | null): Promise<string | null> {
  if (!file || file.size <= 0 || file.size > MAX_FILE_SIZE) {
    return null;
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  const extension = path.extname(file.name);
  const uniqueFilename = `${randomUUID()}${extension}`;
  const filePath = path.join(uploadDir, uniqueFilename);

  await mkdir(uploadDir, { recursive: true });
  await writeFile(filePath, buffer);

  return `/uploads/${uniqueFilename}`;
}