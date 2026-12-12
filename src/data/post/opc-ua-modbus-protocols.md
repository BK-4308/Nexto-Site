---
# 🟡 초안(2026-12-12 · 예약 게시) — draft: true = 검토 전. 관리자(/admin)에서 '초안' 끄면 publishDate 에 자동 게시.
draft: true
publishDate: 2027-02-16T00:00:00Z
author: 넥스투
title: '산업용 통신 프로토콜 비교 — OPC UA·Modbus·EtherNet/IP·PROFINET·MQTT'
excerpt: 'PLC·HMI·SCADA·MES를 잇는 산업용 통신 프로토콜 OPC UA, Modbus, EtherNet/IP, PROFINET, MQTT의 특징과 쓰임새를 한눈에 비교했습니다.'
category: tech
tags:
  - OPC UA
  - Modbus
  - EtherNet/IP
  - PROFINET
  - MQTT
  - 산업용 통신
  - 기술동향
---

공장자동화 설비는 PLC·인버터·계량기·HMI·SCADA·MES가 서로 데이터를 주고받으며 움직입니다.
이때 쓰는 약속이 **산업용 통신 프로토콜(Industrial Protocol)** 입니다. 현장에서 가장 자주 만나는 OPC UA, Modbus, EtherNet/IP, PROFINET, 그리고 IoT에서 많이 쓰는 MQTT를 비교해 보겠습니다.
프로토콜은 "무엇이 더 좋다"보다 **어느 계층에서 무엇을 연결하느냐**로 고르는 것이 핵심입니다.

## Modbus — 오래되고 단순한 표준

Modbus는 1970년대 말 PLC용으로 만들어진 프로토콜로, 구조가 단순하고 공개되어 있어 지금도 가장 널리 쓰입니다.

- **Modbus RTU** — RS-485 직렬 통신. 계량기·온도 조절기·인버터 등 소형 기기에 흔합니다.
- **Modbus TCP** — 같은 구조를 이더넷 위에서 사용합니다.

장점은 거의 모든 기기가 지원한다는 점, 단점은 데이터에 의미(단위·이름)가 없고 **주소 번호로만** 주고받으며 보안 기능이 없다는 점입니다.

## EtherNet/IP와 PROFINET — 실시간 필드버스의 양대 산맥

두 프로토콜은 산업용 이더넷으로 PLC와 현장 I/O·드라이브·로봇을 빠르게 연결합니다.

- **EtherNet/IP** — CIP(Common Industrial Protocol) 기반으로 ODVA가 관리합니다. 로크웰(Allen-Bradley) 계열 PLC와 함께 많이 쓰입니다.
- **PROFINET** — PI(PROFIBUS & PROFINET International)가 관리하며 지멘스 계열 PLC와 함께 많이 쓰입니다. 모션 제어용 등시성 실시간(IRT) 모드도 있습니다.

대체로 **PLC 제조사에 따라** 선택이 정해지는 경우가 많고, 이기종 연결은 게이트웨이로 해결합니다.

## OPC UA — 시스템 간 연결의 공통 언어

OPC UA(Unified Architecture, IEC 62541)는 제조사와 운영체제에 관계없이 데이터를 주고받기 위한 표준입니다.
값만이 아니라 **이름·단위·구조(정보 모델)** 를 함께 전달하고, 인증·암호화 같은 보안 기능을 갖추고 있습니다.
그래서 PLC ↔ SCADA, SCADA ↔ MES·ERP처럼 **상위 시스템 연결**에 특히 잘 맞고, 스마트팩토리 데이터 수집의 기본 선택지가 되었습니다.

## MQTT — 클라우드·IoT로 데이터를 보내는 가벼운 방식

MQTT는 브로커를 가운데 두고 데이터를 발행(Publish)·구독(Subscribe)하는 경량 메시징 프로토콜입니다.
대역폭이 작은 환경과 많은 센서·원격지 데이터를 클라우드로 모으는 데 유리합니다. 산업 현장용으로는 데이터 형식을 정한 Sparkplug 규격이 함께 쓰이기도 합니다.

## 한눈에 비교

| 프로토콜 | 주 용도 | 장점 | 유의할 점 |
|---|---|---|---|
| Modbus RTU/TCP | 소형 기기 연결 | 단순·호환성 최고 | 데이터 의미·보안 없음 |
| EtherNet/IP | PLC ↔ 현장 I/O·드라이브 | 실시간·대규모 생태계 | 제조사 계열 의존 |
| PROFINET | PLC ↔ 현장 I/O·모션 | 실시간·고속 모션 | 제조사 계열 의존 |
| OPC UA | PLC ↔ SCADA·MES·ERP | 정보 모델·보안 | 설정·설계가 상대적으로 복잡 |
| MQTT | 현장 ↔ 클라우드·IoT | 가볍고 확장 쉬움 | 데이터 형식 약속 필요 |

실제 공장에서는 하나만 쓰기보다 **현장은 Modbus·PROFINET 등, 상위는 OPC UA·MQTT**처럼 계층별로 섞어 씁니다.
기존 설비를 바꾸지 않고 게이트웨이로 데이터를 끌어올리는 것도 흔한 방법입니다.

넥스투는 기존 설비의 통신 방식을 먼저 조사한 뒤 [MES](/services/mes)·스마트팩토리 시스템과 연결하는 구성을 설계해 왔습니다.

> OPC UA 등 용어는 [기술 용어집](/glossary#opc-ua)에서, 설비 연결 상담은 [문의하기](/contact)를 이용해 주세요.
