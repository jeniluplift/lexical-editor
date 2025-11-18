export const uploadFile = async (file: File): Promise<string> => {
  // In a real app, you would upload the file to your server here
  // and return the URL of the uploaded file
  // For demo purposes, we'll create a local URL for the file
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  });
};
