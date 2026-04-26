import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Audio } from 'remotion';
import React from 'react';
import { loadFont } from "@remotion/google-fonts/Outfit";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";

const { fontFamily } = loadFont();

const BLUE = "#003366";
const YELLOW = "#FFD700";
const GREEN_WHATS = "#25D366";
const TRANSITION_DURATION = 15;

export const Video04: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	return (
		<AbsoluteFill style={{ backgroundColor: 'black', fontFamily }}>
			<TransitionSeries>
				{/* SCENE 1: 157 frames - Actor at night with EV (Native Audio + Zoom) */}
				<TransitionSeries.Sequence durationInFrames={157}>
					<AbsoluteFill>
						<Video 
							src={staticFile('videos/carro_planeta.mp4')} 
							className="w-full h-full object-cover" 
							style={{ transform: 'scale(1.6)', transformOrigin: 'center 40%' }}
							muted={false}
						/>
						<AbsoluteFill className="justify-center items-center px-10 pt-60">
							<div className="bg-black/50 backdrop-blur-md p-14 rounded-[50px] border border-white/20 w-full">
								<h2 className="text-white text-6xl font-black text-center leading-tight uppercase italic">
									VOCÊ ESCOLHEU UM CARRO ELÉTRICO PORQUE <br/>
									SE IMPORTA COM O <span style={{ color: YELLOW }}>PLANETA.</span>
								</h2>
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-bottom' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 2: 443 frames - The Bill Irony */}
				<TransitionSeries.Sequence durationInFrames={443}>
					<AbsoluteFill>
						<Video 
							src={staticFile('videos/Conta_800_reais.mp4')} 
							className="w-full h-full object-cover" 
							style={{ filter: 'brightness(0.5) saturate(1.2)' }}
							muted
						/>
						<AbsoluteFill className="justify-center items-center px-10">
							<div className="flex flex-col gap-8 w-full">
								<div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[40px] border border-white/10 shadow-2xl">
									<h3 className="text-white text-5xl font-black italic text-center leading-tight">
										O PLANETA AGRADECEU...
									</h3>
								</div>
								<div className="bg-yellow-400 p-10 rounded-[40px] shadow-2xl transform rotate-2 self-center">
									<h3 className="text-blue-900 text-6xl font-black italic text-center leading-tight uppercase">
										MAS SUA CARTEIRA NÃO.
									</h3>
								</div>
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={fade()}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 3: 15s - CLOSING THE CYCLE */}
				<TransitionSeries.Sequence durationInFrames={fps * 15}>
					<AbsoluteFill>
						<Video 
							src={staticFile('videos/Vídeo_de_Telhado_com_Painéis_Solares.mp4')} 
							className="w-full h-full object-cover" 
							muted
						/>
						<AbsoluteFill style={{ background: `linear-gradient(to top, ${BLUE}dd 0%, transparent 50%)` }} />
						
						<AbsoluteFill className="justify-center items-center px-6">
							<div className="bg-black/40 backdrop-blur-3xl p-20 rounded-[80px] border border-white/10 flex flex-col items-center w-full shadow-2xl relative overflow-hidden">
								{/* Top Header */}
								<h3 className="text-white text-5xl font-black text-center uppercase tracking-tighter mb-16 relative z-10 opacity-70">
									FECHANDO O CICLO:
								</h3>
								
								<div className="relative flex flex-col items-center gap-10 w-full z-10">
									{/* Vertical Formula Line */}
									<div className="absolute top-16 bottom-16 w-2 bg-white/5 rounded-full" />
									
									{[
										{ label: "CARRO ELÉTRICO", color: "bg-white/10", text: "text-white", sign: "+", delay: 0, icon: (
											<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
												<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7h2"/>
												<circle cx="7" cy="17" r="2"/><circle cx="15" cy="17" r="2"/>
											</svg>
										)},
										{ label: "ENERGIA SOLAR", color: "bg-yellow-400", text: "text-blue-900", sign: "=", delay: 15, icon: (
											<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
												<circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/><path d="M12 2v2"/><path d="M12 20v2"/>
											</svg>
										)},
										{ label: "100% SUSTENTÁVEL", color: "bg-green-500", text: "text-white", sign: null, delay: 30, icon: (
											<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
												<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
											</svg>
										), isFinal: true }
									].map((item, i) => {
										const entry = spring({ 
											frame: frame - (fps * 20 / 30) - item.delay, 
											fps, 
											config: { damping: 12, stiffness: 100 } 
										});

										return (
											<React.Fragment key={i}>
												<div 
													className={`${item.color} ${item.text} px-14 py-8 rounded-[45px] flex items-center gap-10 shadow-2xl border border-white/20 w-full justify-center`}
													style={{ 
														transform: `scale(${entry}) translateY(${(1 - entry) * 100}px)`,
														opacity: entry,
														boxShadow: item.isFinal ? `0 0 80px rgba(34,197,94,${entry * 0.5})` : 'none'
													}}
												>
													<div className="flex-shrink-0">{item.icon}</div>
													<span className="text-5xl font-black uppercase tracking-tight">{item.label}</span>
												</div>
												
												{item.sign && (
													<div 
														className="text-yellow-400 text-8xl font-black my-2"
														style={{ 
															opacity: spring({ frame: frame - (fps * 20 / 30) - item.delay - 10, fps }),
															transform: `scale(${spring({ frame: frame - (fps * 20 / 30) - item.delay - 10, fps })})`
														}}
													>
														{item.sign}
													</div>
												)}
											</React.Fragment>
										);
									})}
								</div>

								{/* Dynamic Glow Background */}
								<div className="absolute inset-0 bg-gradient-to-b from-yellow-400/5 to-green-500/5 pointer-events-none" />
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-top' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 4: 10s - FINAL CTA */}
				<TransitionSeries.Sequence durationInFrames={fps * 10}>
					<SceneFinalCTA />
				</TransitionSeries.Sequence>
			</TransitionSeries>
		</AbsoluteFill>
	);
};

const SceneFinalCTA: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const pulse = interpolate(Math.sin(frame / 15), [-1, 1], [0.98, 1.02]);
	const shine = interpolate(frame % 60, [0, 60], [-100, 200]);

	return (
		<AbsoluteFill>
			<img 
				src={staticFile('imagens/instalador_painel_solar_mana.jpg')} 
				className="w-full h-full object-cover" 
				style={{ filter: 'brightness(0.5)' }} 
			/>
			<AbsoluteFill style={{ background: `linear-gradient(to top, ${BLUE}f2 0%, ${BLUE}99 100%)` }} />
			
			<AbsoluteFill className="flex flex-col justify-center items-center px-10 gap-14">
				<div 
					className="w-80 h-80 bg-white rounded-full p-2 shadow-[0_0_80px_rgba(255,255,255,0.2)] flex items-center justify-center overflow-hidden border-2 border-white/30"
					style={{ transform: `scale(${pulse})` }}
				>
					<img src={staticFile('imagens/logo.png')} className="w-full h-auto" style={{ borderRadius: '50%' }} />
				</div>
				
				<div className="text-center bg-white/5 p-12 rounded-[60px] backdrop-blur-3xl border border-white/10 w-full shadow-2xl relative overflow-hidden">
					<div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50" />
					<h2 className="text-white text-7xl font-black italic tracking-tighter leading-tight mb-2">
						95% DE ECONOMIA
					</h2>
					<p className="text-white text-4xl font-bold tracking-[0.2em] uppercase opacity-60">FAÇA SEU ORÇAMENTO GRÁTIS</p>
				</div>

				<div 
					className="w-full relative overflow-hidden py-14 rounded-[60px] shadow-[0_20px_50px_rgba(37,211,102,0.3)] border-4 border-white/20" 
					style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
				>
					<div className="absolute top-0 bottom-0 w-32 bg-white/30 blur-xl -skew-x-12" style={{ left: `${shine}%` }} />
					<h3 className="text-white text-[56px] font-black text-center flex items-center justify-center gap-6 tracking-tight">
						<svg width="70" height="70" viewBox="0 0 24 24" fill="currentColor">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
						</svg>
						FALAR NO WHATSAPP
					</h3>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
