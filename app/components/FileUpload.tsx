import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"

interface FileUploaderProps{
  onFileSelect?:(file:File|null)=>void;
}

const FileUpload = ({onFileSelect}:FileUploaderProps) => {
  const maxFileSize = 20 * 1024 * 1024

  const onDrop = useCallback((acceptedFiles:File[]) => {
    const file=acceptedFiles[0]||null;
    onFileSelect?.(file)
  }, [onFileSelect])

  const {getRootProps, getInputProps, isDragActive, acceptedFiles} = useDropzone({
    onDrop, 
    multiple: false,
    accept:{'application/pdf':['.pdf']},
    maxSize: maxFileSize,
  })

  const file=acceptedFiles[0]||null;

  function formatBytes(bytes:number):string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024; // base
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}


  return (
    <div className="w-full gradient-border">
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <div className="space-y-4 cursor-pointer">
          
          {file?(
            <div className="uploader-selected-file" onClick={(e)=>e.stopPropagation()}>
              <img src="/images/pdf.png" alt='pdf' className="size-10" />
              <div className="flex items-center space-x-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 truncate max-w-xs">
                      {file.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatBytes(file.size)}
                    </p>
                </div>
              </div>
              <button className="cursor-pointer p-2" onClick={(e)=>onFileSelect?.(null)}>
                <img src="/icons/cross.svg" alt="remove" className="w-4 h-4" />
              </button>
            </div>
           ):(
            <div>
              <div className="mx-auto w-16 h-16 flex flex-col items-center justify-center mb-2">
                <img src="/icons/info.svg" alt="upload" className="size-20"/>
              </div>
              <p className="text-lg text-gray-500">
                <span className="font-semibold">
                  Upload files here
                </span> or drag and drop
              </p>
              <p className="text-lg text-gray-500">PDF(max size {formatBytes(maxFileSize)})</p>
            </div>
          )}
          
        </div>
      </div>
    </div>
  )
}

export default FileUpload
