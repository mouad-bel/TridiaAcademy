import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Pipe({
    name: 'safeUrl'
})
export class SafeUrlPipe implements PipeTransform
{
    /**
     * Constructor
     */
    constructor(private _domSanitizer: DomSanitizer)
    {
    }

    /**
     * Transform
     *
     * @param url
     */
    transform(url: string): SafeResourceUrl | null
    {
        if ( !url )
        {
            return null;
        }

        // Convert YouTube watch URL to embed URL
        let embedUrl = url;
        if ( url.includes('youtube.com/watch') )
        {
            const videoId = this._extractYouTubeVideoId(url);
            if ( videoId )
            {
                embedUrl = `https://www.youtube.com/embed/${videoId}`;
            }
        }
        else if ( url.includes('youtu.be/') )
        {
            const videoId = url.split('youtu.be/')[1]?.split('?')[0];
            if ( videoId )
            {
                embedUrl = `https://www.youtube.com/embed/${videoId}`;
            }
        }

        return this._domSanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    }

    /**
     * Extract YouTube video ID from URL
     *
     * @param url
     * @private
     */
    private _extractYouTubeVideoId(url: string): string | null
    {
        // Try to extract video ID from watch URL format: youtube.com/watch?v=VIDEO_ID
        const watchMatch = url.match(/(?:youtube\.com\/watch\?v=)([^#&?]{11})/);
        if ( watchMatch && watchMatch[1] )
        {
            return watchMatch[1];
        }

        // Try short URL format: youtu.be/VIDEO_ID
        const shortMatch = url.match(/(?:youtu\.be\/)([^#&?]{11})/);
        if ( shortMatch && shortMatch[1] )
        {
            return shortMatch[1];
        }

        // Try embed format: youtube.com/embed/VIDEO_ID
        const embedMatch = url.match(/(?:youtube\.com\/embed\/)([^#&?]{11})/);
        if ( embedMatch && embedMatch[1] )
        {
            return embedMatch[1];
        }

        return null;
    }
}

