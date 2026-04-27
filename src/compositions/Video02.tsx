import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Audio, Sequence } from 'remotion';
import React from 'react';
import { loadFont } from "@remotion/google-fonts/Outfit";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { RoiChart } from '../components/RoiChart';
import { GoogleReviewsScroll } from '../components/GoogleReview';

const { fontFamily } = loadFont();

const BLUE = "#003366";
const YELLOW = "#FFD700";
const TRANSITION_DURATION = 15;

export const Video02: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	return (
		<AbsoluteFill style={{ backgroundColor: 'black', fontFamily }}>
			<TransitionSeries>
				{/* SCENE 1: 8s - Actor + Invoice Transition (800 -> 40) */}
				<TransitionSeries.Sequence durationInFrames={fps * 8}>
					<AbsoluteFill>
						<Video 
							src={staticFile('videos/Conta_800_reais.mp4')} 
							className="w-full h-full object-cover" 
							muted
						/>
						<AbsoluteFill className="justify-start items-center px-10 pt-16">
							<div className="bg-black/50 backdrop-blur-lg w-[92%] p-14 rounded-[50px] border border-white/20 shadow-2xl flex items-center justify-between px-20">
								<div className="flex flex-col items-start gap-1">
									<span className="text-white text-3xl font-bold uppercase tracking-widest opacity-80 leading-tight">Sua conta<br/>cai para</span>
									{/* Save indicator */}
									<div 
										className="mt-4 bg-green-500 px-6 py-2 rounded-full shadow-lg"
										style={{ 
											opacity: interpolate(frame, [fps * 5, fps * 5.5], [0, 1]),
											transform: `scale(${spring({ frame: frame - fps * 5, fps })})`
										}}
									>
										<span className="text-white text-xl font-black uppercase tracking-tighter">Economia Real</span>
									</div>
								</div>

								<div className="flex items-baseline gap-4">
									<span className="text-white text-5xl font-black opacity-60">R$</span>
									<span className="text-[180px] font-black tabular-nums leading-none" style={{ color: YELLOW }}>
										{Math.round(interpolate(frame, [fps * 2, fps * 5], [800, 60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))}
									</span>
								</div>
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-right' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 2: 15s - ROI CHART */}
				<TransitionSeries.Sequence durationInFrames={fps * 15}>
					<AbsoluteFill style={{ background: `radial-gradient(circle, #004a95 0%, ${BLUE} 100%)` }}>
						<RoiChart />
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={fade()}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 3: 20s - HOUSE + GOOGLE REVIEWS */}
				<TransitionSeries.Sequence durationInFrames={fps * 20}>
					<AbsoluteFill className="overflow-hidden">
						<img 
							src={staticFile('imagens/casa_moderna_energia_solar.jpg')} 
							style={{ 
								width: '100%', 
								height: '100%', 
								objectFit: 'cover',
								transform: `scale(${interpolate(frame, [0, fps * 20], [1, 1.2])})`,
								filter: 'brightness(0.6)'
							}} 
						/>
						
						{/* Google Reviews Overlay - Expanded and with Masking */}
						<AbsoluteFill className="justify-end">
							<div 
								className="h-[85%] w-full relative"
								style={{
									maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
									WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
								}}
							>
								<GoogleReviewsScroll />
							</div>
						</AbsoluteFill>

						<AbsoluteFill className="justify-start items-center pt-24 pointer-events-none">
							<div className="bg-yellow-400 px-16 py-6 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.4)] transform -rotate-2 border-4 border-white/20">
								<span className="text-blue-900 text-5xl font-black uppercase italic tracking-tighter">Clientes Satisfeitos</span>
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-bottom' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 4: 12s - FINAL CTA */}
				<TransitionSeries.Sequence durationInFrames={fps * 12}>
					<AbsoluteFill>
						<Video src={staticFile('videos/24h.mp4')} className="w-full h-full object-cover" muted />
						<AbsoluteFill style={{ background: `linear-gradient(to top, ${BLUE}ee 0%, ${BLUE}aa 100%)`, backdropFilter: 'brightness(0.7)' }} />
						<AbsoluteFill className="flex flex-col justify-center items-center px-10 gap-16">
							<div className="w-80 h-80 bg-white rounded-full p-2 shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden border-2 border-white/20">
								<img src={staticFile('imagens/logo.png')} className="w-full h-auto" style={{ borderRadius: '50%' }} />
							</div>
							<div className="text-center bg-black/40 p-12 rounded-[50px] backdrop-blur-xl border border-white/10 w-full shadow-2xl">
								<h2 className="text-white text-4xl font-bold uppercase tracking-widest opacity-80 mb-2">SISTEMA QUE SE PAGA EM</h2>
								<div className="flex flex-col leading-none">
									<span style={{ color: YELLOW }} className="text-[140px] font-black italic tracking-tighter shadow-yellow-500/20 drop-shadow-2xl">4 ANOS</span>
								</div>
								<p className="text-white text-3xl font-bold tracking-[0.3em] uppercase opacity-90 mt-6">INVESTIMENTO INTELIGENTE</p>
							</div>
							<div className="w-full relative overflow-hidden py-14 rounded-[60px] shadow-2xl border-4" style={{
								background: `linear-gradient(45deg, ${BLUE}, #0056b3)`,
								borderColor: YELLOW,
								transform: `scale(${interpolate(Math.sin(frame / 10), [-1, 1], [0.98, 1.02])})`
							}}>
								<h3 className="text-white text-6xl font-black text-center tracking-normal">FAÇA SEU ORÇAMENTO</h3>
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>
			</TransitionSeries>

			{/* AUDIO: Simplified audio logic to avoid FFmpeg filter limits */}
			<Sequence durationInFrames={Math.floor(fps * 7.5)}>
				<Audio src={staticFile('videos/Conta_800_reais.mp4')} />
			</Sequence>
			<Sequence from={Math.floor(fps * 7.5)}>
				<Audio 
					src={staticFile('videos/Conta_800_reais.mp4')} 
					startFrom={Math.floor(fps * 7.5)} 
					volume={0.1} 
				/>
			</Sequence>
		</AbsoluteFill>
	);
};
