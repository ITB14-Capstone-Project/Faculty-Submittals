# Use an official PHP image as the base image
FROM php:8.2.0-fpm

# Install system dependencies and PHP extensions
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libpng-dev \
    libjpeg62-turbo-dev \
    libfreetype6-dev \
    libzip-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install gd zip pdo pdo_mysql

# Install Composer globally
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Set working directory inside the container
WORKDIR /app

# Copy the application code into the container
COPY . /app

# Set file permissions (to ensure correct access for the app)
RUN chown -R www-data:www-data /app

# Install additional dependencies like Node.js or others if needed
# For example, if you're using Laravel Mix (for front-end assets):
# RUN apt-get install -y nodejs npm

# Expose the port that Laravel will run on
EXPOSE 8000

# Default command (can be overridden in docker-compose)
CMD ["php-fpm"]
