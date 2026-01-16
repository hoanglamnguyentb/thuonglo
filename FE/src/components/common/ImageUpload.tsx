'use client';

import React, { useEffect, useState } from 'react';
import { Upload, message } from 'antd';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';
import { PlusOutlined } from '@ant-design/icons';
import { MediaItem, uploadFileService } from '@/services/upload.service';
import { buildFileUrl } from '@/utils/file';

/** UploadFile mở rộng */
interface UploadFileExt extends UploadFile {
  path?: string;
}

interface ImageUploadProps {
  value?: MediaItem[];
  onChange?: (value: MediaItem[]) => void;
  multiple?: boolean;
  maxCount?: number;
  mediaType: MediaItem['mediaType'];
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  multiple = false,
  maxCount = 1,
  mediaType,
}) => {
  const [fileList, setFileList] = useState<UploadFileExt[]>([]);

  /* =========================
     Sync khi edit form
     ========================= */
  useEffect(() => {
    if (!value) {
      setFileList([]);
      return;
    }

    setFileList(
      value.map((m, index) => ({
        uid: `init-${index}`,
        name: `image-${index}.png`,
        status: 'done',
        url: buildFileUrl(m.url),
        path: m.url,
      }))
    );
  }, [value]);

  /* =========================
    Upload config
     ========================= */
  const uploadProps: UploadProps = {
    listType: 'picture-card',
    multiple,
    maxCount,
    fileList,

    customRequest: async ({ file, onSuccess, onError }) => {
      try {
        const realFile = file as File;

        const formData = new FormData();
        formData.append('files', realFile);

        const res = await uploadFileService.upload(formData);

        if (!res.status || !res.data?.length) {
          throw new Error('Upload thất bại');
        }

        const path = res.data[0];
        const publicUrl = buildFileUrl(path);

        const newFile: UploadFileExt = {
          uid: `${Date.now()}`,
          name: realFile.name,
          status: 'done',
          url: publicUrl,
          path: path,
        };

        setFileList((prev) => {
          const newList = multiple ? [...prev, newFile] : [newFile];

          const medias: MediaItem[] = newList.map((f, index) => ({
            url: f.path!,
            mediaType,
            sortOrder: index,
          }));

          onChange?.(medias);

          return newList;
        });

        onSuccess?.(res, realFile);
      } catch (err) {
        message.error('Upload thất bại');
        onError?.(err as Error);
      }
    },

    onRemove: async (file) => {
      const f = file as UploadFileExt;

      try {
        if (f.path) {
          await uploadFileService.deleteFile(f.path);
        }

        const newList = fileList.filter((x) => x.uid !== file.uid);
        setFileList(newList);

        const medias: MediaItem[] = newList.map((f, index) => ({
          url: f.path!,
          mediaType,
          sortOrder: index,
        }));

        onChange?.(medias);
      } catch {
        message.error('Xoá ảnh thất bại');
        return false;
      }
    },
  };

  return (
    <Upload {...uploadProps}>
      {(!maxCount || fileList.length < maxCount) && (
        <div>
          <PlusOutlined />
          <div style={{ marginTop: 8 }}>Upload</div>
        </div>
      )}
    </Upload>
  );
};

export default ImageUpload;
