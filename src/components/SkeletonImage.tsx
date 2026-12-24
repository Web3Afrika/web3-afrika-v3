import { useEffect, useRef, useState } from "react";
import { cn } from "../util";

interface SkeletonImageProps
	extends Omit<
		React.ImgHTMLAttributes<HTMLImageElement>,
		"onLoad" | "onError"
	> {
	/** Class applied to the outer aspect-ratio wrapper (also holds the skeleton frame). */
	wrapperClassName?: string;
	/** Optional fallback image path if the primary src fails to load. */
	fallbackSrc?: string;
}

/**
 * Renders an empty animated skeleton frame immediately at the target aspect
 * ratio so layouts paint instantaneously with zero CLS, then fades the image in
 * once decoded. Handles cached images and SSR cleanly.
 */
export function SkeletonImage({
	src,
	alt = "",
	className,
	wrapperClassName,
	fallbackSrc,
	loading = "lazy",
	decoding = "async",
	...rest
}: SkeletonImageProps) {
	const imgRef = useRef<HTMLImageElement>(null);
	const [currentSrc, setCurrentSrc] = useState(src);
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		setCurrentSrc(src);
		// Sync with images that already loaded or failed before React hydrated.
		const img = imgRef.current;
		if (img && img.complete) {
			if (img.naturalWidth > 0) {
				setLoaded(true);
			} else if (fallbackSrc && src !== fallbackSrc) {
				setCurrentSrc(fallbackSrc);
			} else {
				setLoaded(true);
			}
		} else {
			setLoaded(false);
		}
	}, [src, fallbackSrc]);

	const handleError = () => {
		if (fallbackSrc && currentSrc !== fallbackSrc) {
			setCurrentSrc(fallbackSrc);
		} else {
			setLoaded(true);
		}
	};

	return (
		<div
			className={cn(
				"relative overflow-hidden bg-[#ECECEC] dark:bg-[#171717]",
				wrapperClassName,
			)}
		>
			{!loaded && (
				<div
					aria-hidden="true"
					className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#E8E8E8] via-[#F3F3F3] to-[#E8E8E8] dark:from-[#161616] dark:via-[#222222] dark:to-[#161616]"
				/>
			)}
			<img
				ref={imgRef}
				src={currentSrc}
				alt={alt}
				loading={loading}
				decoding={decoding}
				onLoad={() => setLoaded(true)}
				onError={handleError}
				className={cn(
					"transition-opacity duration-300",
					loaded ? "opacity-100" : "opacity-0",
					className,
				)}
				{...rest}
			/>
		</div>
	);
}
