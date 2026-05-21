package com.campus.backend_gn.files;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path rootLocation;

    public FileStorageService(@Value("${gn.files.base-location}") String baseLocation) throws IOException {
        this.rootLocation = Paths.get(baseLocation).toAbsolutePath().normalize();
        Files.createDirectories(this.rootLocation);
    }

    public String store(MultipartFile file, String subDirectory) throws IOException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Cannot store empty file");
        }

        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
        String extension = "";
        int dotIndex = originalFilename.lastIndexOf('.');
        if (dotIndex != -1) {
            extension = originalFilename.substring(dotIndex);
        }

        String newFilename = UUID.randomUUID() + extension;
        Path destinationDir = rootLocation.resolve(subDirectory).normalize();
        Files.createDirectories(destinationDir);

        Path destinationFile = destinationDir.resolve(newFilename).normalize();
        Files.copy(file.getInputStream(), destinationFile, StandardCopyOption.REPLACE_EXISTING);

        return rootLocation.relativize(destinationFile).toString().replace("\\", "/");
    }

    public Resource loadAsResource(String relativePath) throws IOException {
        // Convert forward slashes to system-specific path separators for Windows compatibility
        String normalizedPath = relativePath.replace("/", java.io.File.separator);
        Path file = rootLocation.resolve(normalizedPath).normalize();
        
        if (!Files.exists(file)) {
            throw new IllegalArgumentException("File not found: " + relativePath);
        }
        
        if (!Files.isReadable(file)) {
            throw new IllegalArgumentException("File is not readable: " + relativePath);
        }
        
        return new FileSystemResource(file);
    }
}


