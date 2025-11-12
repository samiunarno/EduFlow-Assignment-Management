export const validateFilename = (filename: string): boolean => {
  // Check if filename matches Chinese characters pattern
  const regex = /^[\u4E00-\u9FFF]+\.pdf$/;
  return regex.test(filename);
};

export const validateFileType = (mimetype: string): boolean => {
  return mimetype === 'application/pdf';
};