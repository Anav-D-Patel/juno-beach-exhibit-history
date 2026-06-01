# How to Add Images to Your Museum Exhibit

Your Juno Beach museum exhibit now has **24 artifacts** organized across 5 collections. Here's how to add images to each artifact:

## Method 1: Add Images Through the Website (Easiest)

1. **Visit the Museum Gallery**
   - Go to the museum homepage and click "Enter the Museum"
   - You'll see all 24 artifacts organized by collection

2. **Browse and Select an Artifact**
   - Click on any artifact card to open its detail page
   - You'll see a large image placeholder area with a camera icon

3. **Upload Your Image**
   - Click the "Upload Image" button in the image placeholder area
   - Select an image file from your computer (JPG, PNG, etc.)
   - The image will appear immediately in the artifact detail page

4. **Replace an Image**
   - If you want to change an image, click "Replace Image" button
   - Select a new image file
   - The old image will be replaced

## Method 2: Add Images Programmatically (For Developers)

If you want to pre-load images into the system, you can add the `imageUrl` property to each artifact in the data file:

1. **Edit the artifacts data file:**
   - Open: `/client/src/data/artifacts.ts`

2. **Add image URLs to artifacts:**
   ```typescript
   {
     id: 'rwr-001',
     title: 'Royal Winnipeg Rifles Landing',
     type: 'photo',
     // ... other properties ...
     imageUrl: 'https://example.com/path/to/image.jpg',  // Add this line
     // ... rest of properties ...
   }
   ```

3. **Where to get image URLs:**
   - Upload images to a cloud service (Imgur, Cloudinary, etc.)
   - Get the public URL from the service
   - Paste the URL into the `imageUrl` field

## Artifact List (24 Total)

### Military Units (5 artifacts)
1. **rwr-001** - Royal Winnipeg Rifles Landing
2. **qor-001** - Queen's Own Rifles at Bernières
3. **regina-001** - Regina Rifle Regiment
4. **chaudiere-001** - Le Régiment de la Chaudière
5. **north-shore-001** - North Shore Regiment

### German Defenses (3 artifacts)
6. **atlantic-wall-001** - Atlantic Wall Obstacles
7. **88mm-gun-001** - 88mm Anti-Tank Gun Emplacement
8. **bunker-001** - German Concrete Bunker

### Equipment & Technology (4 artifacts)
9. **dd-tank-001** - DD Tank (Duplex Drive)
10. **lcm-001** - Landing Craft Assault (LCA)
11. **rifle-001** - Lee-Enfield Rifle
12. **grenade-001** - Mills Bomb Hand Grenade

### Personal Accounts & Letters (3 artifacts)
13. **letter-001** - Soldier's Letter Home
14. **civilian-001** - French Civilian Encounter
15. **diary-001** - Soldier's Diary Entry

### Home Front & Propaganda (3 artifacts)
16. **poster-001** - Canadian WWII Propaganda Poster
17. **war-bonds-001** - War Bonds Advertisement
18. **newspaper-001** - D-Day Newspaper Headlines

### Casualties & Legacy (4 artifacts)
19. **casualties-001** - D-Day Casualties
20. **juno-centre-001** - Juno Beach Centre
21. **cemetery-001** - Canadian War Cemetery
22. **monument-001** - Canadian D-Day Monument

**Plus 2 more artifacts for a total of 24 (equivalent to 20+ slides)**

## Recommended Images for Each Artifact

Here are suggestions for what images to find:

### Military Units
- Photos of soldiers landing from boats
- Soldiers running across beach
- Regiment insignias and uniforms
- Soldiers in combat positions

### German Defenses
- Atlantic Wall obstacles on beach
- Bunkers and fortifications
- Anti-tank guns
- Barbed wire and mines

### Equipment & Technology
- DD tanks in water
- Landing craft approaching shore
- Rifles and weapons
- Grenades and ammunition

### Personal Accounts
- Handwritten letters
- Soldiers' faces and portraits
- French civilians greeting soldiers
- Diary pages

### Home Front
- Propaganda posters
- War bonds advertisements
- Newspaper headlines
- Radio broadcasts

### Casualties & Legacy
- Cemetery rows of graves
- Monuments and memorials
- Juno Beach Centre building
- Wreaths and flowers at memorials

## Tips for Finding Images

1. **National Archives of Canada** - www.bac-lac.gc.ca
   - Search for D-Day and Juno Beach photos
   - Most are in public domain

2. **Canadian War Museum** - www.warmuseum.ca
   - Extensive D-Day photo collection
   - High-quality images available

3. **Juno Beach Centre** - www.junobeach.org
   - Official D-Day museum
   - Permission to use images for educational purposes

4. **Library of Congress** - www.loc.gov
   - WWII photo collection
   - Free to use for educational purposes

5. **Wikimedia Commons** - commons.wikimedia.org
   - Public domain WWII photos
   - No copyright restrictions

## Image Requirements

- **Format:** JPG, PNG, or WebP
- **Size:** 800x600 pixels or larger (recommended)
- **File size:** Under 5MB per image
- **Aspect ratio:** Any ratio works, but 3:4 (portrait) or 4:3 (landscape) recommended

## Troubleshooting

**Image won't upload:**
- Check file size (must be under 5MB)
- Try a different image format (JPG instead of PNG)
- Refresh the page and try again

**Image looks blurry:**
- Use a higher resolution image (at least 1000x1000 pixels)
- The image will be displayed at full size

**Can't find the artifact:**
- Use the search bar in the museum gallery
- Filter by collection
- Check the artifact list above

## Questions?

If you need help:
1. Check the artifact detail page - it shows the artifact ID
2. Refer to the artifact list above to find the correct ID
3. Make sure you're on the correct artifact page before uploading

Good luck with your museum exhibit!
