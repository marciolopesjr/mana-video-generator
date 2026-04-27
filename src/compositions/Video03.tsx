import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Audio } from 'remotion';
import React from 'react';
import { loadFont } from "@remotion/google-fonts/Outfit";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";

const { fontFamily } = loadFont();

const BLUE = "#003366";
const YELLOW = "#FFD700";
const TRANSITION_DURATION = 15;

export const Video03: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	return (
		<AbsoluteFill style={{ backgroundColor: 'black', fontFamily }}>
			<TransitionSeries>
				{/* SCENE 1: 3s - Actor in Office */}
				<TransitionSeries.Sequence durationInFrames={fps * 3}>
					<AbsoluteFill>
						<Video 
							src={staticFile('videos/24h.mp4')} 
							className="w-full h-full object-cover" 
							muted
						/>
						<AbsoluteFill className="justify-center items-center px-10 pt-60">
							<div className="bg-black/40 backdrop-blur-md p-14 rounded-[50px] border border-white/20 w-full">
								<h2 className="text-white text-6xl font-black text-center leading-tight">
									QUER SABER QUANTO <br/>
									VOCÊ <span style={{ color: YELLOW }}>ECONOMIZA?</span><br/>
									<span className="text-4xl opacity-90 font-bold uppercase tracking-[0.2em] mt-8 block">Te respondemos em 24h</span>
								</h2>
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-right' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 2: 15s - WhatsApp Steps */}
				<TransitionSeries.Sequence durationInFrames={fps * 15}>
					<SceneWhatsAppSteps />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={fade()}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 3: 10s - FINAL CTA */}
				<TransitionSeries.Sequence durationInFrames={fps * 10}>
					<SceneFinalCTA />
				</TransitionSeries.Sequence>
			</TransitionSeries>

			{/* AUDIO: Simplified audio logic to avoid FFmpeg filter limits */}
			<Sequence durationInFrames={Math.floor(fps * 2.5)}>
				<Audio src={staticFile('videos/24h.mp4')} />
			</Sequence>
			<Sequence from={Math.floor(fps * 2.5)}>
				<Audio 
					src={staticFile('videos/24h.mp4')} 
					startFrom={Math.floor(fps * 2.5)} 
					volume={0.1} 
				/>
			</Sequence>
		</AbsoluteFill>
	);
};

const SceneWhatsAppSteps: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const steps = [
		{ 
			id: 1, 
			text: "Mande sua conta de luz", 
			sub: "Via WhatsApp, de forma rápida e fácil",
			icon: (
				<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
					<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
				</svg>
			)
		},
		{ 
			id: 2, 
			text: "A Maná faz a análise", 
			sub: "Estudo técnico do seu telhado",
			icon: (
				<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
					<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
				</svg>
			)
		},
		{ 
			id: 3, 
			text: "Receba sua proposta", 
			sub: "Projeto completo enviado em até 24h",
			icon: (
				<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
					<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
				</svg>
			)
		}
	];

	return (
		<AbsoluteFill>
			{/* Blurred Video Background for Professional Texture */}
			<Video src={staticFile('videos/Vídeo_de_Telhado_com_Painéis_Solares.mp4')} className="w-full h-full object-cover" muted />
			<AbsoluteFill style={{ background: `linear-gradient(to bottom, ${BLUE}cc, ${BLUE}ee)`, backdropFilter: 'blur(25px)' }} />

			<AbsoluteFill className="p-10 flex flex-col justify-center gap-14">
				<div className="mb-4">
					<h3 className="text-white text-4xl font-bold opacity-60 uppercase tracking-[0.4em] text-center mb-2">Processo Maná</h3>
					<h4 className="text-white text-[110px] font-black text-center uppercase tracking-tight leading-none">
						É MUITO <span style={{ color: YELLOW }}>SIMPLES</span>
					</h4>
				</div>
				
				<div className="relative flex flex-col gap-8">
					{/* Vertical Connection Line */}
					<div className="absolute left-[89px] top-10 bottom-10 w-1.5 bg-white/10 overflow-hidden rounded-full">
						<div 
							className="w-full bg-yellow-400 shadow-[0_0_20px_#FFD700]" 
							style={{ 
								height: `${interpolate(frame, [0, fps * 10], [0, 100])}%`,
								transition: 'height 0.1s linear'
							}} 
						/>
					</div>

					{steps.map((step, i) => {
						const stepEntry = spring({ 
							frame: frame - (i * 15), 
							fps,
							config: { damping: 14, stiffness: 100 }
						});

						return (
							<div 
								key={i}
								className="bg-white/5 backdrop-blur-3xl p-10 rounded-[50px] border border-white/10 flex items-center gap-10 shadow-2xl relative z-10 overflow-hidden"
								style={{
									transform: `translateX(${(1 - stepEntry) * 800}px) scale(${interpolate(stepEntry, [0, 1], [0.95, 1])})`,
									opacity: stepEntry,
								}}
							>
								<div className="relative flex-shrink-0">
									<div className="w-40 h-40 bg-yellow-400 rounded-3xl flex items-center justify-center text-blue-900 shadow-[0_0_40px_rgba(255,215,0,0.4)] border-4 border-white/40">
										{step.icon}
									</div>
									<div className="absolute -top-4 -right-4 w-14 h-14 bg-white rounded-full flex items-center justify-center text-blue-900 text-3xl font-black shadow-lg border-2 border-yellow-400">
										{step.id}
									</div>
								</div>
								
								<div className="flex flex-col gap-2">
									<p className="text-white text-[44px] font-black tracking-tight leading-tight">{step.text}</p>
									<p className="text-white/60 text-3xl font-medium tracking-wide">{step.sub}</p>
								</div>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const SceneFinalCTA: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	// Entrance animations
	const logoScale = spring({ frame, fps, config: { damping: 12 } });
	const cardEntry = spring({ frame: frame - 10, fps, config: { damping: 14 } });
	const buttonEntry = spring({ frame: frame - 20, fps, config: { damping: 12 } });

	// Continuous effects
	const pulse = interpolate(Math.sin(frame / 15), [-1, 1], [0.98, 1.02]);
	const shine = interpolate(frame % 60, [0, 60], [-100, 200]);

	return (
		<AbsoluteFill>
			<Video src={staticFile('videos/Vídeo_de_Telhado_com_Painéis_Solares.mp4')} className="w-full h-full object-cover" muted />
			<AbsoluteFill style={{ background: `linear-gradient(to top, ${BLUE}f2 0%, ${BLUE}99 100%)`, backdropFilter: 'brightness(0.6)' }} />
			
			<AbsoluteFill className="flex flex-col justify-center items-center px-10 gap-14">
				{/* Pulsing Logo */}
				<div 
					className="w-80 h-80 bg-white rounded-full p-2 shadow-[0_0_80px_rgba(255,255,255,0.2)] flex items-center justify-center overflow-hidden border-2 border-white/30"
					style={{
						transform: `scale(${logoScale * pulse})`,
						opacity: logoScale
					}}
				>
					<img 
						src={staticFile('imagens/logo.png')} 
						className="w-full h-auto" 
						style={{ borderRadius: '50%' }} 
					/>
				</div>
				
				{/* Location Card with Premium Glassmorphism */}
				<div 
					className="text-center bg-white/5 p-12 rounded-[60px] backdrop-blur-3xl border border-white/10 w-full shadow-2xl overflow-hidden relative"
					style={{
						transform: `translateY(${(1 - cardEntry) * 100}px)`,
						opacity: cardEntry
					}}
				>
					<div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50" />
					<h2 className="text-white text-6xl font-black italic tracking-tighter leading-tight mb-2">
						ENERGIA SOLAR
					</h2>
					<p className="text-white text-3xl font-bold tracking-[0.4em] uppercase opacity-60">REFERÊNCIA NO LITORAL</p>
				</div>

				{/* WhatsApp Button with Shine Effect */}
				<div 
					className="w-full relative overflow-hidden py-14 rounded-[60px] shadow-[0_20px_50px_rgba(37,211,102,0.3)] border-4 border-white/20 group" 
					style={{
						background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
						transform: `translateY(${(1 - buttonEntry) * 100}px) scale(${buttonEntry})`,
						opacity: buttonEntry
					}}
				>
					{/* Animated Shine */}
					<div 
						className="absolute top-0 bottom-0 w-32 bg-white/30 blur-xl -skew-x-12"
						style={{ left: `${shine}%` }}
					/>
					
					<h3 className="text-white text-[56px] font-black text-center flex items-center justify-center gap-6 tracking-tight">
						<svg width="70" height="70" viewBox="0 0 24 24" fill="currentColor">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
						</svg>
						FALAR AGORA
					</h3>
				</div>
				
				<p className="text-white font-bold text-3xl mt-4 opacity-80 animate-pulse">Atendimento imediato para toda a região</p>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
