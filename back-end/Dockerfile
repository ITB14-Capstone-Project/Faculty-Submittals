FROM php:8.2.0-fpm

# Install dependencies and PHP extensions (including PostgreSQL)
RUN apt-get update && apt-get install -y \
    git unzip curl libpng-dev libjpeg62-turbo-dev libfreetype6-dev libzip-dev libpq-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install gd zip pdo pdo_pgsql pgsql

# Install Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Set working directory
WORKDIR /app

# Copy project files
COPY . .

# Install PHP dependencies via Composer
RUN composer install --no-interaction --prefer-dist --optimize-autoloader

# Set correct permissions for Laravel
RUN chown -R www-data:www-data /app/storage /app/bootstrap/cache \
    && chmod -R 755 /app/storage /app/bootstrap/cache

# Expose port (Render will override with $PORT)
EXPOSE 8000

# Run migrations, seed database, and start Laravel server
# Assumes all sensitive variables (APP_KEY, DB_*) are set in Render's environment variables
CMD php artisan storage:link && php artisan serve --host=0.0.0.0 --port=$PORT php artisan cache:clear && php artisan optimize:clear

# --------------------THIS CAN BE USED WHEN THE DATABASE IS NEW--------------------
# php artisan db:seed
# php artisan migrate &&