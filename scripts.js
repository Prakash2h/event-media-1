// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('uploadForm');
    const fileInput = document.getElementById('fileInput');
    const gallery = document.getElementById('gallery');

    // Handle file upload
    form.addEventListener('submit', function(event) {
        event.preventDefault();  // Prevent form submission

        const file = fileInput.files[0];  // Get the selected file
        if (!file) return;  // If no file is selected, do nothing

        // Create a new file preview (image or video)
        const filePreview = document.createElement('div');
        filePreview.classList.add('file-preview');

        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            img.alt = file.name;
            filePreview.appendChild(img);
        } else if (file.type.startsWith('video/')) {
            const video = document.createElement('video');
            video.src = URL.createObjectURL(file);
            video.controls = true;
            video.alt = file.name;
            filePreview.appendChild(video);
        }

        // Append the preview to the gallery
        gallery.appendChild(filePreview);

        // Reset the form for the next upload
        form.reset();
    });
});