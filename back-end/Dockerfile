# Use PHP CLI instead of FPM so we can serve HTTP traffic
FROM php:8.2-cli

# Install dependencies
RUN apt-get update && apt-get install -y \
    git unzip curl libzip-dev libpng-dev libjpeg-dev libfreetype6-dev \
    && docker-php-ext-install pdo pdo_mysql zip

# Install Composer globally
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /app

# Copy app source
COPY . .

# Set permissions
RUN chmod -R 755 /app

EXPOSE 8000

# Run Laravel's built-in HTTP server on container start
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
