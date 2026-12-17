---
name: 'Momentum Habit Track'
description: 'Identidade visual inspirada no How We Feel: base escura profunda, quatro famílias cromáticas luminosas por energia, tipografia editorial contrastada e formas orgânicas.'
title: 'Momentum Habit Track'
version: 2.0.0
generated: true
colors:
  primary: '#6b9eff'
  on-primary: '#061326'
  primary-hover: '#8ab4ff'
  secondary: '#4edea3'
  accent: '#f6c958'
  coral: '#ff756b'
  neutral: '#0b0c10'
  surface: '#14161d'
  on-surface: '#f5f5f7'
  on-surface-variant: '#a1a6b5'
  surface-dim: '#0b0c10'
  surface-container: '#1c1f29'
  background: '#0b0c10'
  text-primary: '#f5f5f7'
  text-secondary: '#a1a6b5'
  text-muted: '#6c7282'
  border: '#262a36'
  outline: '#2e3342'
  border-subtle: '#1a1d26'
  error: '#ff756b'
  success: '#4edea3'
typography:
  display-lg:
    fontFamily: 'Crimson Pro'
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.15
  display-lg-mobile:
    fontFamily: 'Crimson Pro'
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.2
  headline-lg:
    fontFamily: 'Crimson Pro'
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
  headline-md:
    fontFamily: 'Crimson Pro'
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.25
  headline-sm:
    fontFamily: 'Crimson Pro'
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
  title-lg:
    fontFamily: 'Lato'
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
  body-md:
    fontFamily: 'Lato'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: 'Lato'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: 'Lato'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.5
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 14px
  lg: 18px
  xl: 24px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  fast:
    duration: 150ms
    timingFunction: ease-out
  standard:
    duration: 250ms
    timingFunction: ease-in-out
---

# Design System Specification

## Overview
Sistema visual do **Momentum** inspirado na estética acolhedora, editorial e orgânica do *How We Feel*: fundo carvão profundo para dar luminosidade a quatro cores expressivas de energia/categoria, contraste entre serifa editorial e sans-serif humanista, e geometria suave sem bordas rígidas.

## Colors
- **Primary (Azul Sereno)**: #6b9eff
- **On-Primary**: #061326
- **Secondary (Verde Menta/Sálvia)**: #4edea3
- **Accent (Âmbar Dourado)**: #f6c958
- **Coral (Energia Quente)**: #ff756b
- **Neutral Surface**: #0b0c10

### Color Palette
| Role | Token | Hex | Swatch | Luminance | Usage |
| :--- | :--- | :--- | :---: | :---: | :--- |
| Primary Brand | `colors.primary` | #6b9eff | ■ | 0.36 | Ações principais, hábitos de foco/leitura, links ativos |
| On-Primary | `colors.on-primary` | #061326 | ■ | 0.01 | Texto de alto contraste sobre fundo primário |
| Primary Hover | `colors.primary-hover` | #8ab4ff | ■ | 0.47 | Estado hover em elementos primários |
| Secondary | `colors.secondary` | #4edea3 | ■ | 0.57 | Hábitos de saúde/hidratação, consistência, badges positivos |
| Accent (Amber) | `colors.accent` | #f6c958 | ■ | 0.61 | Hábitos de mindfulness, sequências em destaque |
| Coral | `colors.coral` | #ff756b | ■ | 0.33 | Hábitos de movimento/energia física |
| Neutral Surface | `colors.neutral` | #0b0c10 | ■ | 0.00 | Fundo principal profundo para destacar gradientes luminosos |
| Surface | `colors.surface` | #14161d | ■ | 0.01 | Containers base e barras de navegação |
| Surface Dim | `colors.surface-dim` | #0b0c10 | ■ | 0.00 | Rodapé e áreas recuadas |
| Surface Container | `colors.surface-container` | #1c1f29 | ■ | 0.02 | Cards de hábitos e métricas com separação suave |
| Page Background | `colors.background` | #0b0c10 | ■ | 0.00 | Canvas principal |
| Primary Text | `colors.text-primary` | #f5f5f7 | ■ | 0.92 | Títulos e leitura principal |
| Secondary Text | `colors.text-secondary` | #a1a6b5 | ■ | 0.38 | Subtítulos e descrições |
| Muted Text | `colors.text-muted` | #6c7282 | ■ | 0.17 | Rótulos discretos e estados futuros |
| Border | `colors.border` | #262a36 | ■ | 0.02 | Divisores sutis quando necessários |
| Border Subtle | `colors.border-subtle` | #1a1d26 | ■ | 0.01 | Contornos quase imperceptíveis |
| Error | `colors.error` | #ff756b | ■ | 0.33 | Ações destrutivas e alertas |
| Success | `colors.success` | #4edea3 | ■ | 0.57 | Confirmações positivas |

## Typography
- **Display & Headline Font**: Crimson Pro (serifa editorial acolhedora para saudações, títulos de seção e nomes de hábitos)
- **Body & UI Font**: Lato (sans-serif humanista para controles, métricas e descrições)
- **Base Size**: 16px
- **Scale**: 1.25 (Major Third)

### Typography Scale
| Level | Font Family | Size | Weight | Line Height | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Display | Crimson Pro | 48px | 600 (Semibold) | 1.15 | `text-display-lg font-display` | Saudações e títulos principais |
| Headline | Crimson Pro | 28px | 500 (Medium) | 1.25 | `text-headline-md font-headline` | Cabeçalhos de seção e nomes de hábitos |
| Title | Lato | 20px | 700 (Bold) | 1.3 | `text-title-lg font-body` | Títulos de cards e métricas |
| Body | Lato | 16px | 400 (Regular) | 1.5 | `text-body-md font-body` | Textos de apoio e descrições |
| Caption | Lato | 12px | 600 (Semibold) | 1.5 | `text-label-sm font-label` | Datas, tags e rótulos |

## Layout & Spacing
- **Base Grid**: 8px
- **Canvas Shelf Spacing**: 80px
- **Screen Margins**: 24px

### Spacing & Geometry
- **Base Grid**: 8px baseline (`xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`).
- **Border Radius**: 6px (`rounded-sm`), 10px (`rounded`), 14px (`rounded-md`), 18px (`rounded-lg`), 24px (`rounded-xl`), 9999px (`rounded-full`).

## Elevation & Depth
- **Flat Surface (`shadow-none`)**: Base escura profunda sem bordas rígidas.
- **Luminous Tinted Surface**: Cards em `surface-container` com brilho radial sutil da cor da categoria do hábito.
- **Overlay Surface (`shadow-xl`)**: Modais e popovers.

## Shapes
- **Pill Controls**: `rounded-full` (9999px) em todos os botões primários, filtros, tags e marcadores diários de check-in.
- **Organic Cards**: `rounded-xl` (24px) para cards de métricas e hábitos.

## Motion & Micro-interaction
- **Fast (`150ms ease-out`)**: Hover em botões e feedback tátil nos círculos de check-in.
- **Standard (`250ms ease-in-out`)**: Transições de abas e abertura de drawers.

## Voice & Content Strategy
- **Calmo e Humano**: Linguagem encorajadora, sem pressão punitiva.
- **Hierarquia Clara**: Títulos editoriais curtos combinados com métricas objetivas.

## Do's and Don'ts
- **Do**: Usar formas circulares (`rounded-full`) para botões e check-ins diários, e `rounded-xl` (24px) para cards, com brilho suave da cor de cada categoria.
- **Don't**: Usar bordas duras (`border-slate-*`) ou quadrados rígidos nos marcadores de progresso diário.

## Component Guidelines
- **Buttons**: Botões primários usam `bg-primary hover:bg-primary-hover text-on-primary rounded-full font-semibold px-5 py-2.5`. Botões secundários usam `bg-surface-container hover:bg-surface text-text-primary rounded-full px-5 py-2.5`.
- **Cards**: Containers usam `bg-surface-container rounded-xl p-6` com halo/gradiente sutil da cor de energia correspondente.
- **Inputs**: Campos usam `bg-surface border border-border focus:border-primary text-text-primary rounded-md px-4 py-2.5`.
