FROM php:8.2.0-fpm

# Install dependencies and PHP extensions (including PostgreSQL)
RUN apt-get update && apt-get install -y \
    git unzip curl libpng-dev libjpeg62-turbo-dev libfreetype6-dev libzip-dev libpq-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install gd zip pdo pdo_pgsql pgsql

# Install dependencies and PHP extensions
RUN apt-get clean \
    && rm -rf /var/lib/apt/lists/* \
        && apt-get update \
            && apt-get install -y --no-install-recommends \
                    -o Acquire::Retries=5 \
                            git \
                                    unzip \
                                            curl \
                                                    libpng-dev \
                                                            libjpeg62-turbo-dev \
                                                                    libfreetype6-dev \
                                                                            libzip-dev \
                                                                                    libpq-dev \
                                                                                        && docker-php-ext-configure gd \
                                                                                                --with-freetype \
                                                                                                        --with-jpeg \
                                                                                                            && docker-php-ext-install gd zip pdo pdo_pgsql pgsql \
                                                                                                                && rm -rf /var/lib/apt/lists/*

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
# CMD php artisan storage:link && php artisan migrate --force && php artisan db:seed --force 

CMD php artisan serve --host=0.0.0.0 --port=8000
# --------------------THIS CAN BE USED WHEN THE DATABASE IS NEW--------------------
