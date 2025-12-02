import axios from 'axios'

interface uploadFileToStorageParams {
  file: File
  onProgress: (sizeInBytes: number) => void
}

interface uploadFileToStorageOptions {
  signal?: AbortSignal
}

export async function uploadFileToStorage(
  { file, onProgress }: uploadFileToStorageParams,
  optional?: uploadFileToStorageOptions
) {
  const data = new FormData()
  data.append('file', file)

  const response = await axios.post<{ url: string }>(
    'http://localhost:3333/uploads',
    data,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      signal: optional?.signal,
      onUploadProgress(progressEvent) {
        onProgress(progressEvent.loaded)
      },
    }
  )

  return { url: response.data.url }
}
