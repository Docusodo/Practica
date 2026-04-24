export const getImageUrl = (imagePath, title) => {
  if (!imagePath || imagePath === '') {
    return `https://via.placeholder.com/300x450?text=${encodeURIComponent(title)}`;
  }
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  return imagePath;
};

export const getPlaceholderImage = (title, width = 300, height = 450) => {
  return `https://via.placeholder.com/${width}x${height}?text=${encodeURIComponent(title)}`;
};

export const debounce = (function_, delay) => {
  let timeoutId;
  return (...arguments_) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => function_(...arguments_), delay);
  };
};

export const formatPrice = (price) => {
  return `${price} MDL`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ro-RO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
