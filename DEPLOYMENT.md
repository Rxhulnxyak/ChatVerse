# Deployment Instructions for ai.kartik.sbs

## Quick Deployment Steps

### 1. Upload Build Files to Server

Upload the contents of the `build/` folder to your server at `/var/www/ai.kartik.sbs/`

**Option A: Using SCP (from your local machine)**
```bash
scp -r build/* root@your-server-ip:/var/www/ai.kartik.sbs/
```

**Option B: Using SFTP or FileZilla**
- Connect to your server
- Navigate to `/var/www/ai.kartik.sbs/`
- Upload all files from the `build/` folder

### 2. Update Nginx Configuration

**On your server, run:**

```bash
# Backup existing config
sudo cp /etc/nginx/sites-enabled/ai.kartik.sbs /etc/nginx/sites-enabled/ai.kartik.sbs.backup

# Edit the config
sudo nano /etc/nginx/sites-enabled/ai.kartik.sbs
```

**Copy and paste the content from `nginx.conf` file in this project**

Or use this command to directly replace (after uploading nginx.conf to server):
```bash
sudo cp ~/nginx.conf /etc/nginx/sites-enabled/ai.kartik.sbs
```

### 3. Test and Reload Nginx

```bash
# Test configuration
sudo nginx -t

# If test passes, reload Nginx
sudo systemctl reload nginx

# Check Nginx status
sudo systemctl status nginx
```

### 4. Verify Deployment

```bash
# Check if files are in correct location
ls -la /var/www/ai.kartik.sbs/

# You should see:
# - index.html
# - static/ folder
# - favicon.ico
# - etc.
```

### 5. Clear Browser Cache

- Open https://ai.kartik.sbs in incognito/private mode
- Or clear your browser cache and refresh

---

## Key Changes Made

1. **Fixed `try_files` directive**: Changed from `try_files $uri /index.html;` to `try_files $uri $uri/ /index.html;`
   - This ensures React Router works correctly for all routes

2. **Added homepage to package.json**: `"homepage": "https://ai.kartik.sbs"`
   - This ensures React builds with correct asset paths

3. **Added dark mode fix**: Prevents white flash on page load
   - Dark mode now loads immediately

4. **Added static asset caching**: Improves performance
   - JS, CSS, images are cached for 1 year

---

## Troubleshooting

### Still seeing white screen?
1. Check browser console (F12) for errors
2. Verify files are in `/var/www/ai.kartik.sbs/`
3. Check Nginx error logs: `sudo tail -f /var/log/nginx/ai_error.log`
4. Ensure correct permissions: `sudo chown -R www-data:www-data /var/www/ai.kartik.sbs/`

### Dark mode not working?
1. Clear browser cache and localStorage
2. Open in incognito mode to test
3. Check browser console for JavaScript errors

### SSL Issues?
- Certbot certificates are already configured
- If expired, renew: `sudo certbot renew`
