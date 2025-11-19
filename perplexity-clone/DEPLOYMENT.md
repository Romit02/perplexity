# Deployment Guide

## Quick Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
cd perplexity-clone
vercel
```

4. Follow the prompts:
   - Set up and deploy: Yes
   - Which scope: [Your account]
   - Link to existing project: No
   - Project name: perplexity-clone
   - Directory: ./
   - Override settings: No

5. For production deployment:
```bash
vercel --prod
```

### Option 2: GitHub + Vercel Integration

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Perplexity AI clone"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: (leave default)
6. Add Environment Variable:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: `https://mock-askperplexity.piyushhhxyz.deno.net`
7. Click "Deploy"

### Option 3: Manual Vercel Import

1. Go to [Vercel](https://vercel.com/new)
2. Select "Import Git Repository"
3. Paste your repository URL
4. Follow steps from Option 2

## Environment Variables

Make sure to set in Vercel dashboard:

```
NEXT_PUBLIC_API_URL=https://mock-askperplexity.piyushhhxyz.deno.net
```

## Post-Deployment

1. Test the deployment:
   - Visit your Vercel URL
   - Try the landing page search
   - Send a query and verify streaming works
   - Test multiple messages in one chat
   - Verify "New Chat" button works

2. Update README.md with your live links:
   - Replace `[Add your deployed link here]` with your Vercel URL
   - Replace `[Add your repo link here]` with your GitHub URL

3. Submit:
   - GitHub Repository (public)
   - Vercel Deployed Link

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure `.env.local` is NOT committed (it's in .gitignore)
- Set environment variables in Vercel dashboard

### Streaming Doesn't Work
- Verify `NEXT_PUBLIC_API_URL` is set in Vercel
- Check browser console for CORS errors
- Test API endpoint directly with curl

### Styles Look Wrong
- Clear browser cache
- Check Tailwind CSS is compiling
- Verify `globals.css` is imported in `layout.tsx`

## Performance Tips

1. The app uses Next.js 16 with Turbopack (faster builds)
2. Streaming is handled client-side for optimal UX
3. Auto-scroll is debounced for smooth performance
4. React Query caches appropriately

## Support

If you encounter issues:
1. Check the [Next.js Docs](https://nextjs.org/docs)
2. Review [Vercel Deployment Docs](https://vercel.com/docs)
3. Test locally first with `npm run dev`
