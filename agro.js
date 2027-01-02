import {kg,impulse,glide} from './agro-mass-001.js?v=003';
import {criarFazendeiro} from './fazendeiro.js?v=002';
import {SWIM,deepEnough,wadeSpeed,createSplash} from './fazendeiro-nado-001.js?v=004';
import {loadFarmer,createFarmer,TOOLS as HAND_TOOLS} from './fazendeiro-animado-001.js?v=012';
import {MINE_HAULER,mineGround,mineFits,createMineHauler} from './mine-hauler-001.js?v=002';
import {createMineHauler as createMineHaulerModel} from './mine-hauler-model-001.js?v=003';
import {FIRE_RING,createFireRing} from './meca-fire-001.js?v=001';
import {createFireRingView} from './meca-fire-model-001.js?v=001';
import {VORTEX,createVortexFlight,pointDistance,sweptCells} from './meca-vortex-001.js?v=001';
import {createVortexView} from './meca-vortex-model-001.js?v=001';
import {christmasSnow,seasonalSky,createSnowView} from './snow-agro-001.js?v=002';
import {holidayLayout,createHoliday} from './natal-001.js?v=001';
import {createHolidayVisual,addHolidayMecaDecoration} from './natal-model-001.js?v=001';
import {MECA,createMecaDrive,mecaFits,mecaAt} from './meca-001.js?v=006';
import {createMeca} from './meca-model-001.js?v=011';
import {MECA_SAW,sawContact} from './meca-saw-001.js?v=001';
import {MECA_GRIP,createMecaArms,closestGrip,nearestSegmentPoint} from './meca-grip-001.js?v=007';
import {SET7_NAMES} from './set7-identity-001.js?v=005';
import {recoveryPose} from './vehicle-recovery-001.js?v=001';
import {createGraphics} from './graphics-001.js?v=007';
import {buildGraphicsPanel} from './graphics-panel-001.js?v=002';
import {readGraphics,writeGraphics,createTrialGuard,GRAPHICS_PRESETS,PLANTS} from './graphics-settings-001.js?v=002';
import {AGRO_PERFORMANCE_KEY,AGRO_PERFORMANCE,performanceMode,createFrameGate} from './agro-performance-001.js?v=001';
import {BACKHOE,BACKHOE_PARK,backhoeState,backhoeCommand,rearTransport,localToMap,backhoeGround,backhoeTerrainPassable,backhoeFits,protectBackhoe} from './backhoe-001.js?v=006';
import {createBackhoe} from './backhoe-model-001.js?v=009';
import {combinePlane} from './combine-running-001.js?v=002';
import {makeHeavyGround,HEAVY_GROUND,logTop,rubbleTop} from './heavy-ground-001.js?v=020';
import {bindMapTouch,gestureDelta} from './map-touch-001.js?v=001';
import {collectSoil} from './soil-contact-001.js?v=006';
import {findVerts,exhibits as vertsExhibits} from './verts-site.js?v=014';
import {buildVerts} from './verts-model.js?v=033';
import {UTV} from './utv-001.js?v=003';
import {createUTV} from './utv-model-001.js?v=005';
import {createTowCable,hitchPoint,MAX_TOW_REACH,towReach} from './sandbox-tow-001.js?v=001';
import {createSandboxFleet} from './sandbox-fleet-001.js?v=025';
import {courseBounds,createCourseGround,savedCourse} from './sandbox-course-001.js?v=002';
import {structureParts} from './sandbox-demolition-001.js?v=003';
import {createSandboxSurfaces} from './sandbox-surfaces-001.js?v=001';
import {createSandboxDemolition} from './sandbox-demolition-001.js?v=003';
import {createMachineGround,onField} from './sandbox-machine-ground-001.js?v=011';
import {createSandboxBed,createSandboxHydrology} from './sandbox-hydrology-001.js?v=001';
import {createFarmMap,bindMapTab,LOOK as MAP_LOOK,guideAngle,distanceText,mapDistance,ARRIVE} from './farm-map-001.js?v=003';
import {createMapIrrigation} from './irrigation-map-001.js?v=004';
import {riverLevel,chooseRiverTrial,createRiverTrial,inRiverTrial,overlapsRiverTrial} from './river-trial-001.js?v=002';
import {createRiverTrialVisual,createRiverMapVisual} from './river-trial-visual-001.js?v=002';
import {EXCAVATOR,DIG,PARK,excavatorArm,driveArm,stepExcavatorArm,excavatorTip,excavatorEdge,excavatorContactGap,excavatorGroundStep,excavatorDig,excavatorGround,excavatorFits,excavatorTerrainPassable,createExcavatorDrive,excavatorArmCommands,excavatorLevers,excavatorControlPrefs} from './excavator-001.js?v=015';
import {bindTrackSlider} from './excavator-slider-001.js?v=001';
import {createBatExcavator} from './excavator-model-001.js?v=013';
import {WHEEL_MACHINE,WHEEL_PARK,WHEEL_GEOMETRY,wheelArm,wheelGround,wheelFits,wheelGap,wheelEdge,wheelWorld,wheelLocal,wheelDischarge,createWheelDrive,createWheelProcess} from './bucketwheel-001.js?v=002';
import {createBucketWheel} from './bucketwheel-model-001.js?v=002';
import {GRADER,graderFits,graderGround,gradePass} from './grader-001.js?v=009';
import {createMotorGrader} from './grader-model-001.js?v=009';
import {coopRequest,openCoopLobby,createCoopPeer} from './coop-client-001.js?v=001';
import {createTrailBike} from './trail-bike-model-001.js?v=016';
import {USED,usedPrice,readScrapped,saleBlock} from './used-market-001.js?v=002';
import {buildWorkshop,findWorkshop,WASH_PAD} from './workshop-view-001.js?v=002';
import {SERVICE,serviceNuts,createOilJob,createWheelJob,createServiceBook} from './service-job-001.js?v=002';
import {GRIME,WASH,createGrime,grimeName,createWashJob,washPrice} from './grime-001.js?v=001';
import {createGrimeSkin} from './grime-view-001.js?v=001';
import {buildWash} from './wash-view-001.js?v=001';
import {buildService} from './service-view-001.js?v=002';
import {UPKEEP,farmBill,machineUpkeep,servicedUpkeep,createUpkeep} from './farm-upkeep-001.js?v=002';
import {createMarketPrices} from './market-prices-001.js?v=001';
import {createOrderBoard,BOARD} from './order-board-001.js?v=001';
import {buildOrderBoard,BOARD_PAPERS} from './order-board-view-001.js?v=002';
import {createFishing,castSpot,waterKind,FISHING,FISH} from './pesca-001.js?v=002';
import {createFishingView} from './pesca-visual-001.js?v=004';
import {createAnimals} from './animals-001.js?v=003';
import {createAnimalsView} from './animals-model-001.js?v=004';
import {BICYCLE,bicycleClear,createBicycleDrive} from './bicycle-001.js?v=001';
import {createBicycle} from './bicycle-model-001.js?v=007';
import {createTrailBikeDrive,trailBikeClear} from './trail-bike-drive-001.js?v=007';
import {findVehicleExit,vehicleCovers as physicalVehicleCovers,vehicleDistance,nearbyBoardable,bodyOf,VEHICLE_BODY} from './vehicle-exit-001.js?v=029';
import {createWeather} from './weather-agro-001.js?v=002';
import {createWeatherView} from './weather-view-agro-001.js?v=004';
import * as T from 'three';
import {createSandboxRoads} from './sandbox-roads-001.js?v=001';
import {createSandboxTrees} from './sandbox-trees-001.js?v=010';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {villageSite,RESERVE} from './old-village-001.js?v=002';
import {createTitle,skipTitleOnce} from './title-screen-001.js?v=002';
import {createDayClock,clockText as hourText,DAY,skyArc,nightness} from './day-cycle-001.js?v=002';
import {createNightLamp} from './night-lamp-001.js?v=001';
import {createNightMarks} from './night-marks-001.js?v=001';
import {createNightFigure,guardSpot,FIGURE} from './night-figure-001.js?v=003';
import {CALLER,createNightCaller} from './night-caller-001.js?v=002';
import {createNightCallerView} from './night-caller-model-001.js?v=002';
import {KEEP,KEEP_ITEMS,LETTER,createKeepsake} from './keepsake-001.js?v=002';
import {createKeepsakeView} from './keepsake-view-001.js?v=002';
import {POST,createPosts} from './lantern-post-001.js?v=001';
import {createPostView} from './lantern-post-view-001.js?v=001';
import {createNightFigureView} from './night-figure-model-001.js?v=003';
import {DAWN,createDawnVisit} from './dawn-visit-001.js?v=001';
import {createDawnVisitView,createDawnTraces} from './dawn-visit-view-001.js?v=001';
import {createEnvironment,updateVegetationWind,makeWoodDeposit,setSeasonalSnowCover} from './environment-agro.js?v=035';
import {chooseLoaderStand,loaderAtStand} from './earthworks-001.js?v=001';
import {createGranularEarth,CAPACITY as EARTH_CAPACITY,BACKHOE_CAPACITY,MAX_GRAINS} from './granular-earth-001.js?v=021';
import {makeGranularView} from './granular-visual-001.js?v=004';
import {createAgriculture,plotRect,harvestTankCapacity} from './agriculture-001.js?v=027';
import {createAgroLogistics,LOGISTICS,LOGISTICS_ITEMS,PROCESSING,isProcessor,isStorage,isFlush,receivingSilo,turnOrigins,BUILD_COST,buildCost} from './agro-logistics-001.js?v=010';
import {createLogisticsVisual} from './agro-logistics-visual-001.js?v=015';
import {planBeltRoute} from './base-3d/belt-route-001.js';
import {CROPS as LOGISTICS_CROPS} from './crop-stages-001.js?v=005';
import {createAgricultureVisual} from './agriculture-visual-001.js?v=022';
import {chooseFarmDock} from './agriculture-drive-001.js?v=002';
import {agroFootprintBlock} from './tractor-collision-001.js?v=009';
import {buildCornHeader,cornWork,cornFootprint,cornContains} from './corn-header-001.js?v=001';
import {buildGrainHeader,grainWork,grainCompatible,parkedHeader,headerContains,headerApproach,headerFootprint} from './grain-header-001.js?v=001';
import {createAgroCombine,dischargePoint} from './combine-model-001.js?v=012';
import {unloadAvailability} from './combine-unload-001.js?v=010';
import {createCombineDrive,createFieldTractorDrive} from './combine-drive-001.js?v=014';
import {bindAgroFullscreen} from './fullscreen-001.js?v=002';
import {vehicleAxes,driverRightAngle,driverLookShift} from './vehicle-controls-001.js?v=002';
import {bindVehicleTouch,createPedalTransmission} from './wheel-input-001.js?v=002';
import {cropTicks,growTime,keepGrowth,GROWTH_PACE,FIELD_LOOKUP,SOIL_PHASES,WHEAT_PHASES,cropName,stockText} from './crop-stages-001.js?v=005';
import {canTractorOccupy,canCombineCross,canPlaneCrossGround} from './tractor-collision-001.js?v=009';
import {bindWalkStick,walkKeyAxes} from './walk-stick-001.js?v=001';
import {beforeUpdate} from './update-001.js?v=001';
import {IMPLEMENT_SHOP,IMPLEMENT_IDS,readImplements,implementRows,nextImplementId} from './implement-stock-001.js?v=001';
import {createFleetSpares,readSpares,kindOf} from './fleet-spares-001.js?v=001';
import {showroomModel} from './verts-stock.js?v=031';
import {createFabHitch,createFabPool,covers as fabCovers,footprint as fabFootprint,pinAt} from './fabse7-hitch-001.js?v=013';
import {BOREAL} from './boreal-size.js?v=001';
import {createBoreal,BOREAL_BASE} from './boreal-001.js?v=003';
import {createQ4,Q4_BASE} from './mtz-q4-001.js?v=003';
import {createBrasa,BRASA_BASE,BRASA_LOCK} from './brasa-x6-001.js?v=003';
import {createMedium,LOCK as MEDIUM_LOCK,BASE as MEDIUM_BASE} from './medium-fabse7-001.js?v=003';
import {createOldTractor,LOCK as OLD_LOCK,BASE as OLD_BASE,OLD_SCALE} from './old-tractor-model-001.js?v=004';
import {createAgroTractor} from './tractor-model-001.js?v=013';
import {createTractorDrive} from './tractor-drive-001.js?v=006';
import {retireTitan} from './retire-titan-001.js?v=001';
import {createAgroWorld,AGRO_SAVE_KEY as LAB_SAVE_KEY} from './agro-world.js?v=004';

import {createFarmHelpers,routeHelper,CROPS,MACHINES,HELPER_LABELS} from './farm-helpers-001.js?v=015';

import {createAgroPlane} from './agro-plane-model-001.js?v=006';
import {airstripAvailable,findAirstrip,onAirstrip,restorePlane,planeSnapshot,requestPlaneTakeoff,requestPlaneLanding,canRecoverPlane,recoverPlane,stepAgroPlane,canApplyFertilizer,sprayCells} from './plane-flight-001.js?v=003';

import {MILL_TRIAL,createMillTrial,chooseTrialStops,findMillSpot} from './mill-trial-001.js?v=007';
import {addTrialMarker,addTrialMill} from './mill-trial-visual-001.js?v=003';

import {createShopOrders} from './shop-orders-001.js?v=001';
import {TRUCK_GOODS,FIELD_PLACE,MILL_PLACE,createHaul,canHaulAt,haulRoadGuide,HAUL_LIMIT} from './truck-haul-001.js?v=018';
import {createFlourContract,FLOUR_GOAL,flourNextStep} from './flour-contract-001.js?v=001';
import {createTracks,CONTACTS} from './tracks-001.js?v=013';
import {createAgroTruck} from './agro-truck-model-001.js?v=010';
import {placeRoadMud,createMudTraction,mudStatusText,roadMudAt} from './road-mud-001.js?v=002';
import {RAPTOR,raptorKmh,raptorCameraSpeed,raptorCourse,raptorTerrain,restoreRaptor,createRaptorDrive} from './ranger-raptor-001.js?v=009';
import {createRangerRaptor,addRaptorRocks,addRaptorYard} from './ranger-raptor-model-001.js?v=012';
import {createRaptorDirt} from './raptor-dirt-001.js?v=004';
import {createRaptorRouteVisual} from './raptor-route-visual-001.js?v=001';
import {planRaptorRoute,routeProgress,drawRaptorScreen} from './raptor-navigation-001.js?v=003';
import {findRaptorCircuit,circuitAt,circuitToWorld,raptorLoopRunup,raptorLoopGate,raptorLoopDeck} from './raptor-circuit-001.js?v=005';
import {addRaptorCircuit,raptorSteelDeck} from './raptor-circuit-visual-001.js?v=007';
import {RAPTOR_DEAL,createRaptorDeal,raptorDisplaySpot} from './raptor-unlock-001.js?v=001';
import {addRoadMud} from './road-mud-visual-001.js?v=004';

import {IMPLEMENTS,findImplementYard,restoreImplementYard,createFarmImplements,implementContains} from './farm-implements-001.js?v=012';
import {createAutoHitch,hitchMatch,rearCandidates} from './auto-hitch-001.js?v=002';
import {createFarmImplementModels} from './farm-implement-models-001.js?v=003';
import {createImplementHelper} from './implement-helper-001.js?v=010';
import {createCompactHaul,compactClear,CART_LIMIT,trailerAfterMove,parkedTrailerBehind,trailerReceiveStatus,trailerOccupies as physicalTrailerOccupies,grain} from './compact-tractor-001.js?v=020';
import {createCompactRig} from './compact-tractor-model-001.js?v=012';

import {WATER_CAN,FERTILIZER_PACK,FERTILIZER_PRICE,fertilizerNeed,SEED_PACK,SEED_PRICES,STARTER_SEEDS,seedNeed,createCampaign,campaignSites,handJob,campaignLesson,FIRST_TRACTOR_PRICE,FIRST_COMBINE_PRICE,FLOUR_UNIT_PRICE,FIRST_ORDER_FLOUR,FIRST_ORDER_BONUS,CAMP_CHAINS,CAREER_ORDERS,CAMP_FLEET} from './campaign-001.js?v=036';

import {CABIN,ARRIVAL_SECONDS,ARRIVAL_CAP,chooseHome,doorCenter,freshArrival,houseBlocks,houseFloor,insideHouse,localPoint,muralPoint,worldPoint,introKit,introTarget} from './campaign-arrival-001.js?v=005';
import {createLands} from './campaign-lands-001.js?v=002';
import {createLandsVisual} from './campaign-lands-visual-001.js?v=001';
import {makeArrivalScene,makeCampaignHome} from './campaign-home-model-001.js?v=013';
import {marketSite,buildMarket,marketRoad,roadsideMarket,roadside,driveway} from './market-001.js?v=005';
import {addCampaignCounter,addCampaignWell,makeHandTools,addLoadSpot} from './campaign-visual-001.js?v=006';

let weather,weatherView,snowView,snowActive=false,snowDateCheck=-Infinity,exitNotice='',exitNoticeUntil=0;
let campArrival=null,campHome=null,campFilm=null,campTime=0,campHomeVisual=null,campKit=introKit(null),careerHint=null,campTractorTaught=false,campGuide={done:false,offerSeen:false},raining=false,campLessonField=0;
// Links de demonstração antigos abrem sua cena quando não há modo explícito.
const launch=new URLSearchParams(location.search);
const sandboxVisit=!launch.has('modo')&&['milho','canola','q4','boreal','brasa','pequeno','umido','arado','moto','utv','raptor','esteira','colheitadeira','mercado','verts','estrada','fazendeiro','nado','bicicleta','animais','onca','pesca'].includes(launch.get('visita'));
const gameMode=['sandbox','campanha','rios','coop'].includes(launch.get('modo'))||sandboxVisit?'sandbox':'campanha';
const isCampaign=gameMode==='campanha',isCoop=gameMode==='coop',isSandbox=gameMode==='sandbox',isWaterMap=gameMode==='rios'||isSandbox;
let coopClock=0,coopRoom=null,coopState=null,coopPeer=null,coopBusy=false,coopNext=0,coopNote='',coopNoteUntil=0,coopToolMotion=0;

// Terras (só Carreira): lands fica nulo no Sandbox, onde o mapa é livre.
let lands=null,landsVisual=null,landView=false,landPick=-1;
let verts=null,combineTransit=false;
const campAux={};let aux=null,bikeLoading=false;
const bikeRecover=()=>el('bikeRecover');
// fabPool: implementos grandes da Carreira, soltos de qualquer trator. spares: unidades extras de um mesmo veículo.
let fabPool=null,spares=null;
const implementNames=Object.fromEntries(IMPLEMENT_IDS.map(id=>[id,IMPLEMENT_SHOP[id].name]));
const spareBodies=()=>spares?.list.flatMap(s=>s.cart?.visible?[[s.uid,s.pose],['trailer#'+s.uid,s.state.trailer]]:[[s.uid,s.pose]])??[];
const fabTractor=id=>id==='medium'||id==='tracked'||id==='q4'||id==='boreal'||id==='brasa';
const campOwned=id=>!isCampaign||(id==='old'||id==='bicycle')&&!!campAux[id]||campaign?.owns(id)===true;
// Trator do antigo fazendeiro: já está ao lado da cabana na Carreira. Ainda sem implementos.
const OLD_TRACTOR=Object.freeze({name:'Trator velho',help:'O trator do antigo fazendeiro. Fraco e enferrujado, mas funciona.',width:1.15,power:2.6,scale:1.03});
const ownsRaptor=()=>isCampaign?campOwned('raptor'):raptorDeal?.owned;
let campaign,campSites,campWalker,campMarker,campVisit=null,handActive=false,handCell=-1,campRefresh=0,handTools,handSwing=null;
const el=id=>document.getElementById(id),hint=el('hint'),panel=el('panel'),panelBody=el('panelBody');
const quickMenu=el('quickMenu');
function setQuickMenu(open){
 if(open)closeLands();
 if(open&&buildType)endLogisticsBuild();
 if(open)document.body.dataset.menuOpen='true';else delete document.body.dataset.menuOpen;
 uiText(el('quickMenuLabel'),open?'Fechar':'Menu');if(open)syncMenu();
 quickMenu.setAttribute('aria-expanded',String(!!open));if(open&&walk)el('boardVehicle').hidden=el('readNote').hidden=true;
}
// Resumo lido do estado real sempre que o menu abre; nada aqui é persistido.
function syncMenu(){
 if(aux?.fab)syncAux();
 el('operationMode').hidden=isCoop;el('homeMenu').hidden=isCoop;
 el('farmLinks').hidden=isCoop||mode!=='walk'||campArrival==='house';
 if(isCoop||mode!=='map'||!farm)return;
 const s=isCampaign?campaign.state():millTrial.state(),sum=o=>Object.values(o??{}).reduce((n,v)=>n+v,0);
 uiText(el('menuCash'),trialMoney(s.cash));uiText(el('menuFields'),String(farm.list().length));
 uiText(el('menuStock'),sum(farm.baggedCrops())+s.flour+sum(s.goods)+' un.');
 uiText(el('orderInfo'),isCampaign?campGuide.done?'Guia concluído':campaignGoal().title:flourContract.active?'Entregue farinha na loja':shopOrders?.active?orderLine():flourContract.accepted?'Escolha um pedido da loja':'Entregue farinha e receba pelo pedido');
}
function toggleQuickMenu(){setQuickMenu(document.body.dataset.menuOpen!=='true');}
const op=el('operate'),implement=el('implement'),unload=el('unload');
const walkingTouch=bindWalkStick(el('walkStick'),el('walkStickKnob'));
const drivingTouch=bindVehicleTouch({wheel:el('driveWheel'),pedal:el('drivePedal'),track:el('pedalTrack'),readout:el('pedalReadout'),brake:el('raptorBrakePedal'),brakeTrack:el('raptorBrakeTrack'),brakeReadout:el('raptorBrakeReadout')});
const raptorPedals=createPedalTransmission();
const planeControls=el('planeControls'),planeCamera=el('planeCamera'),planeAssist=el('planeAssist'),planeSpray=el('planeSpray'),planeSwap=el('planeSwap');
const flightDirection=bindWalkStick(el('planeDirection'),el('planeDirection').querySelector('span'));
const flightAltitude=bindWalkStick(el('planeAltitude'),el('planeAltitude').querySelector('span'));
const flightKeys=new Set(),flightCodes=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','ControlLeft','ControlRight','KeyQ','KeyE','Space','KeyL','KeyC','Escape']);
let airstrip=null,planeState=null,planeMesh=null,planeView=null,planeNotice=0,planeFertTime=0,planeChanged=0,planeCells=0,planeInvert=false,planeSpraying=false,planeSprayLast=null;
const planeEye=new T.Vector3(),planeAim=new T.Vector3(),planeOffset=new T.Vector3();
const uiText=(el,text)=>{if(el.textContent!==text)el.textContent=text;};
// Aviso pontual sobre o mapa. Status contínuo (ajudantes, contadores) usa só uiText(hint,…).
let noticeUntil=0;
function hideNotice(){noticeUntil=0;el('mapNotice').hidden=true;}
function announce(text,action=null,sticky=false){
 uiText(hint,text);if(mode!=='map')return;
 uiText(el('mapNoticeText'),text);
 const go=el('mapNoticeAction');go.hidden=!action;if(action){uiText(go,action[0]);go.onclick=()=>{hideNotice();action[1]();};}
 noticeUntil=sticky?Infinity:last+(action?14000:7000);el('mapNotice').hidden=false;
}
const button=(text,click)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=click;return b;};
const defaultHint=isCampaign?'Siga Meu objetivo ou caminhe pela fazenda. Toque num campo para ver detalhes.':'Quer cultivar sem dirigir? Abra Ajudantes. Toque no campo para ver mais opções.';
let scene,camera,renderer,orbit,env,visual,world,farm,map,starterId,preview,helpers,helperCombine=null,helperDock=null,helperDirty=false;
let combinePark=null,routeDraft=null,routeMark=null;
let logistics,logisticsView,spraying=null,buildType=null,buildMove=null,buildDir=0,buildFlip=false,buildStart=null,buildPoints=[],buildPlan=null;
const loaderHitch=el('loaderHitch'),scoopButton=el('scoop'),guidanceEarth=el('guidanceEarth');
const EXC_CONTROL_KEY="fabrik.agro.excavator.controls.v1";
let excPrefs=excavatorControlPrefs(null);try{excPrefs=excavatorControlPrefs(JSON.parse(localStorage.getItem(EXC_CONTROL_KEY)));}catch{}
const excTrackKeys=new Set(),excTrackLeft=bindTrackSlider(el('excTrackLeft')),excTrackRight=bindTrackSlider(el('excTrackRight'));
function resetExcInputs(){excLeft.reset();excRight.reset();excTrackLeft.reset();excTrackRight.reset();excTrackKeys.clear();}
const excLeft=bindWalkStick(el('excLeft'),el('excLeftKnob')),excRight=bindWalkStick(el('excRight'),el('excRightKnob')),excCenter=new T.Vector3(),excMotion={x:0,y:0,z:0};
const wheelLeft=bindWalkStick(el('wheelLeft'),el('wheelLeftKnob')),wheelRight=bindWalkStick(el('wheelRight'),el('wheelRightKnob'));
const mecaLeft=bindWalkStick(el('mecaLeft'),el('mecaLeftKnob')),mecaRight=bindWalkStick(el('mecaRight'),el('mecaRightKnob'));
const earthJoystick=el('earthJoystick'),loaderTouch=bindWalkStick(el('loaderStick'),el('loaderKnob')),loaderKeys=new Set();
const worksButtons=[loaderHitch,scoopButton,guidanceEarth,earthJoystick];
let sandboxTrees,sandboxRoads,sandboxSurfaces,sandboxCourseGround=()=>0,roadPaintTimer=0,sandboxFieldPatch=null,sandboxHandMode='plow';
const towing=createTowCable();let towLine=null,towBlocked=false;
// travelSoil: solo cedendo sob as rodas; só escavar de propósito desfaz a lavoura.
let travelSoil=false;
let machineGround=null,demolition=null,fleetDamage=null,runwayRemoved=false;
const vehicleCovers=(id,...args)=>!fleetDamage?.erased(id)&&physicalVehicleCovers(id,...args);
// Para o veículo em movimento, implemento e carretinha soltos não são parede: massContact empurra ou segura.
// Só o implemento que está sendo engatado de ré (docking) continua firme.
let ramming=false,docking=null;
const looseSolid=id=>!ramming||docking===id;
const trailerOccupies=(...args)=>!fleetDamage?.erased('trailer')&&(compactHaul?.attached||looseSolid('trailer'))&&physicalTrailerOccupies(...args);
let vortexFlight=null,vortexView=null,vortexSaveTimer=0,vortexDirty=false;
let fireRing=null,fireView=null,fireDirty=false,fireSaveTimer=0,fireCraterPending=false;
const vortexPoint=new T.Vector3();
let holiday=null,holidayVisual=null,holidayBadge=null;
let earth,granules,heavyGround,riverTrial,riverTrialVisual,irrigation,loaderDigCredit=0,meshTimer=0,sceneryTimer=0,sceneryPatch=null,baseAgroBlock=()=>false,raptorTerrainRevision=-1;
const lip=new T.Vector3(),loaderEdgeA=Array.from({length:10},()=>new T.Vector3()),loaderEdgeB=Array.from({length:10},()=>new T.Vector3());
let mode='map',walk=null,drive=null,tractor=null,tractorPose=null,tractorDrive=null,tractorCam=null,previousView=null,marking=false,corner=null,draft=null,inspectId=null;
const cornVisit=isSandbox&&new URLSearchParams(location.search).get('visita')==='milho';
const canolaVisit=isSandbox&&launch.get('visita')==='canola';
const q4Visit=isSandbox&&new URLSearchParams(location.search).get('visita')==='q4';
const borealVisit=isSandbox&&launch.get('visita')==='boreal';
const brasaVisit=isSandbox&&launch.get('visita')==='brasa';
const compactVisit=isSandbox&&new URLSearchParams(location.search).get('visita')==='pequeno';
const wetVisit=isSandbox&&new URLSearchParams(location.search).get('visita')==='umido';
const soilVisit=wetVisit||isSandbox&&new URLSearchParams(location.search).get('visita')==='arado';
const bikeVisit=isSandbox&&new URLSearchParams(location.search).get('visita')==='moto';
const utvVisit=isSandbox&&launch.get('visita')==='utv';
const raptorVisit=isSandbox&&launch.get('visita')==='raptor';
const trackedVisit=isSandbox&&launch.get('visita')==='esteira';
// Abre a Carreira na frente do mural de encomendas, numa partida própria.
const boardVisit=isCampaign&&new URLSearchParams(location.search).get('visita')==='mural',workshopVisit=isCampaign&&new URLSearchParams(location.search).get('visita')==='oficina';
const nightVisit=isCampaign&&launch.get('visita')==='noite',keepVisit=isCampaign&&launch.get('visita')==='caixa',postVisit=isCampaign&&launch.get('visita')==='marcos',woodVisit=isCampaign&&launch.get('visita')==='mata',dawnVisit=isCampaign&&launch.get('visita')==='amanhecer';
const filmVisit=isCampaign&&new URLSearchParams(location.search).get('visita')==='chegada';
const vertsVisit=isSandbox&&launch.get('visita')==='verts';
const roadVisit=isSandbox&&launch.get('visita')==='estrada';
// Campo pronto para testar as quatro ferramentas de mão, inclusive o regador, que no Sandbox comum não existe.
const handVisit=isSandbox&&launch.get('visita')==='fazendeiro';
const bicycleVisit=isSandbox&&launch.get('visita')==='bicicleta';
const swimVisit=isSandbox&&launch.get('visita')==='nado';
const animalVisit=isSandbox&&launch.get('visita')==='animais';
const jaguarVisit=isSandbox&&launch.get('visita')==='onca';
const fishVisit=isSandbox&&launch.get('visita')==='pesca';
const AGRO_SAVE_KEY=fishVisit?LAB_SAVE_KEY+'.sandbox.pesca':jaguarVisit?LAB_SAVE_KEY+'.sandbox.onca':animalVisit?LAB_SAVE_KEY+'.sandbox.animais':bicycleVisit?LAB_SAVE_KEY+'.sandbox.bicicleta':swimVisit?LAB_SAVE_KEY+'.sandbox.nado':handVisit?LAB_SAVE_KEY+'.sandbox.fazendeiro':roadVisit?LAB_SAVE_KEY+'.sandbox.estrada':vertsVisit?LAB_SAVE_KEY+'.sandbox.verts':bikeVisit?LAB_SAVE_KEY+'.sandbox.moto':utvVisit?LAB_SAVE_KEY+'.sandbox.utv':raptorVisit?LAB_SAVE_KEY+'.sandbox.raptor':trackedVisit?LAB_SAVE_KEY+'.sandbox.esteira':filmVisit?LAB_SAVE_KEY+'.career.chegada':nightVisit?LAB_SAVE_KEY+'.career.noite':keepVisit?LAB_SAVE_KEY+'.career.caixa':postVisit?LAB_SAVE_KEY+'.career.marcos':woodVisit?LAB_SAVE_KEY+'.career.mata':dawnVisit?LAB_SAVE_KEY+'.career.amanhecer':boardVisit?LAB_SAVE_KEY+'.career.mural':workshopVisit?LAB_SAVE_KEY+'.career.oficina':wetVisit?LAB_SAVE_KEY+'.sandbox.umido':soilVisit?LAB_SAVE_KEY+'.sandbox.arado':compactVisit?LAB_SAVE_KEY+'.sandbox.pequeno':q4Visit?LAB_SAVE_KEY+'.sandbox.q4':borealVisit?LAB_SAVE_KEY+'.sandbox.boreal':brasaVisit?LAB_SAVE_KEY+'.sandbox.brasa':canolaVisit?LAB_SAVE_KEY+'.sandbox.canola':cornVisit?LAB_SAVE_KEY+'.sandbox.m8':isCampaign?LAB_SAVE_KEY+'.career':isSandbox?LAB_SAVE_KEY+'.sandbox':isWaterMap?LAB_SAVE_KEY+'.rios':LAB_SAVE_KEY;
const AGRO_PREVIOUS_KEY=AGRO_SAVE_KEY+'.previous';
let activeRun=null,restarting=false,saveLocked=false,timeCarry=0,auto=0,last=0,lookDrag=null;
const keys=new Map(),frustum=new T.Frustum(),vp=new T.Matrix4();
const pointer=new T.Vector2(),groundPlane=new T.Plane(new T.Vector3(0,1,0),0),ray=new T.Raycaster(),hit=new T.Vector3();
const walkAim=new T.Vector3(),walkLook=new T.Vector3(),focus=new T.Vector3();
const cameraVehicleQ=new T.Quaternion();
const tractorCamera=el('tractorCamera'),eyes=new T.Vector3(),cameraTarget=new T.Vector3(),offset=new T.Vector3(),front=new T.Vector3(),worldUp=new T.Vector3(0,1,0);
const isFieldTractor=()=>!!drive&&drive.tool!=='harvest';
const isTruck=()=>mode==='truck',isRaptor=()=>mode==='raptor';
let raptorDeal,raptorDrive,raptorMesh,raptorLand,utvLand,bikeLand,raptorYard,raptorTrail,raptorNotice=0,raptorPulse=0,raptorNav=null,raptorCircuit=null,raptorLights=false,raptorReplan=0,raptorRouteVisual,raptorDirt;
const raptorTraction=el('raptorTraction'),raptorDestination=el('raptorDestination'),raptorRecover=el('raptorRecover');
let useRigidRaptor=new URLSearchParams(location.search).get('fisica')!=='classica',loadingRaptor=false,circuitVisual;

const raptorHeadlights=el('raptorHeadlights'),raptorHandbrake=el('raptorHandbrake');
const raptorHeld=new Set(),raptorPointers=new Map();
const raptorGpsHUD=el('raptorGpsHUD'),raptorGpsCanvas=el('raptorGpsCanvas'),raptorGpsText=el('raptorGpsText');
const raptorControls=[raptorTraction,raptorDestination,raptorHeadlights,raptorHandbrake];
const raptorPressed=(k)=>raptorHeld.has(k)||raptorPointers.has(k);
const isCompact=()=>mode==='compact';
const isTractor=()=>mode==='tractor'||isFieldTractor()||!!aux;
const isCombine=()=>mode==='combine';
const hasVehicleView=()=>isTractor()||isCombine()||isTruck()||isCompact()||isRaptor();
const woodGroups=[];
let flourContract,shopOrders=null,orderNote='';
const orderButton=el('flourOrder');
let marketView=null;
function placeMarket(point,saved){
 const p=marketSite(point,isCampaign);
 const extension=roadside(point)?marketRoad(world,(i,x,z)=>farm.contains(i)||logistics.exists(i)||
  world.land[i]!=null||world.waterAt(i)||world.agroSolids.has(i)||world.publicRoads.buildings[i]||
  env.agricultureBlocked(i,x,z)||Math.abs(earth.height(x,z))>.16||sandboxRoads?.strength(x,z)>.12||
  (riverTrial?.depth(x,z)??0)>.055):null;
 if(roadside(point)&&!extension)return false;
 // Existing player structures take precedence over the larger shop.
 for(let z=Math.ceil(p.z-9.3);z<=p.z+(p.road??p.apron)+.45;z++)for(let x=Math.ceil(p.x-4.42);x<=p.x+8.45;x++){
  if(z>p.z+p.apron+.45&&!driveway(p,x,z,.45))continue;
  const i=world.idx(x,z);
  if(i<0||farm.contains(i)||logistics.exists(i)||world.agroSolids.has(i)||world.land[i]!=null||
   world.publicRoads.buildings[i]||world.waterAt(i)||env.agricultureBlocked(i,x,z)||
   Math.abs(earth.height(x,z))>.16||sandboxRoads?.strength(x,z)>.12||
   campHome&&houseBlocks(campHome,x,z,true))return false;
 }
 if(saved&&(!saved.marketHall||p.road&&!roadside(saved.campSites?.market??{}))&&[...Object.values(saved.fleetPos??{}),saved.haul?.pose,saved.lastManualCombine,
  saved.compact?.pose,saved.raptor,saved.millTrial?.mill,saved.airplane,saved.fleetPos?.medium?.fertilizer,
  saved.fleetPos?.medium?.seed,saved.fleetPos?.medium?.plow,saved.fleetPos?.q4?.plow,saved.fleetPos?.q4?.seed,saved.fleetPos?.q4?.fertilizer,
  saved.fleetPos?.boreal?.plow,saved.fleetPos?.boreal?.seed,saved.fleetPos?.boreal?.fertilizer,
  saved.fleetPos?.brasa?.plow,saved.fleetPos?.brasa?.seed,saved.fleetPos?.brasa?.fertilizer]
  .some(q=>q&&q.x>p.x-4.5&&q.x<p.x+6&&q.z>p.z-9&&q.z<p.z+1.45))return false;
 if(extension){
  const area={x:0,z:0,width:42,depth:36};
  const apron=extension.connect();
  env.setMarketApron(apron);
  env.refreshAgriculture(area);
 }
 marketView=buildMarket(scene,p);
 if(extension){
  const yard=marketView.yard;
  marketView.yard=(x,z,r=0)=>yard(x,z,r)||extension.tiles.has(world.idx(Math.round(x),Math.round(z)));
 }
 env.refreshAgriculture({x:p.x-6,z:p.z-11,width:16,depth:p.road?23:19});
 return true;
}
let millTrial,trialStops=[],trialFocus=null,millView=null,millRunning=false,millDemolitionId=null;
let mudPatches=[],sandboxMudVisuals=new Map(),truckTraction,compactTraction,bigTraction,truckMud=null,compactMud=null;
let haul=null,truckMesh=null,truckDrive=null,truckNotice='',truckNoticeTime=0,truckPulse=0,truckGuide=[],truckGuidePoint=null;
const truckMap=el('truckMap'),truckLoad=el('truckLoad'),truckDrop=el('truckDrop'),truckRoute=el('truckRoute'),truckItem=el('truckItem');
const largeHitch=el('largeHitch'),largeWork=el('largeWork'),yardGuide=el('yardGuide');
let compactRack,largeRack,compactYard,largeYard,compactTools,largeTools,implementHelper,largeNotice=0,compactWorkNote='';
let compactHaul=null,compactMesh=null,compactDrive=null,compactTipTime=0,compactNotice=0,compactPulse=0,compactDirty=false;
// Há um berço de entrega compartilhado. A segunda plataforma fica no depósito.
const grainHead={id:'grain',label:'Cereais · trigo e canola',factory:buildGrainHeader,work:grainWork,accepts:grainCompatible,foot:headerFootprint,contains:headerContains};
const cornHead={id:'corn',label:'M8 · milho',factory:buildCornHeader,work:cornWork,accepts:crop=>crop==='corn',foot:cornFootprint,contains:cornContains};
const headFor=crop=>crop==='corn'?cornHead:grainHead;
let looseGrain=null,selectedHead=grainHead;
const wrongHead=()=>selectedHead===cornHead?'Use a plataforma de cereais':'Use a M8 para milho';
function makeCombine(dock){
 const machine=createAgroCombine(scene,dock,selectedHead.factory);
 if(looseGrain)machine.park(gradeTractor(looseGrain,'combine'));
 return machine;
}
function headerObstacle(x,z,r){
 if(looseGrain)return selectedHead.contains(looseGrain,x,z,r);
 const p=isCombine()?drive?.d:parkedManual?lastManualCombine:null;
 return !!p&&selectedHead.contains(parkedHeader(p),x,z,r);
}
function approachHeader(g){
 const {gap,aligned}=headerApproach(looseGrain,g.d);
 if(gap>.32)g.separated=true;
 if(!g.separated||!aligned||gap<-.055||gap>.075||g.d.speed<=0||g.d.down||g.unloading||!engineRunning())return;
 if(!headerClear(g.d.x,g.d.z,g.d.yaw))return;
 looseGrain=null;g.visual.park(null);syncDrive(farm.get(g.id));save();vehicleQuickNotice('Engate concluído · '+selectedHead.label);
}
const electrics={lightsOn:false,hazard:false,beacon:false,pipe:false};
function headerPanel(){
 if(!isCombine()||!drive)return;
 keys.clear();drivingTouch.reset();showPanel('Colheitadeira SET7');
 const g=drive;
 lines(selectedHead.label+(looseGrain?' · No chão. Alinhe o alimentador e avance para engatar.':' · Engatada. Descarregue pelo lado da escada.'));
 if(!looseGrain)lines('Para trocar, solte a plataforma, recue e pare. Volte a Máquina para pedir a outra.');
 const row=document.createElement('div');row.className='rows';
 for(const [key,label] of Object.entries({lightsOn:'Faróis',hazard:'Pisca-alerta',beacon:'Giroflex',pipe:'Tubo de descarga'})){
  const b=button(label+(electrics[key]?' · ligado':' · desligado'),()=>{
   electrics[key]=!electrics[key];headerPanel();
  });
  b.setAttribute('aria-pressed',String(electrics[key]));
  b.disabled=key==='pipe'&&(!engineRunning()||g.unloading>0);row.append(b);
 }
 if(!looseGrain){
  const safe=()=>engineRunning()&&!g.d.down&&!g.unloading&&!g.releasing&&Math.abs(g.d.speed)<.025;
  const detach=button('Soltar plataforma',()=>{
   if(!safe())return;
   g.releasing=true;keys.clear();drivingTouch.reset();
   closePanel();syncDrive(farm.get(g.id));
  });
  detach.disabled=!safe();row.append(detach);
  if(detach.disabled)lines('Para soltar, ligue o motor, pare e levante a plataforma fora da descarga.');
 }else{
  const next=selectedHead===grainHead?cornHead:grainHead;
  const canSwap=()=>looseGrain&&engineRunning()&&!g.unloading&&!g.releasing&&Math.abs(g.d.speed)<.025&&
   headerApproach(looseGrain,g.d).gap>.32;
  const swap=button(next===cornHead?'Pedir plataforma de milho M8':'Pedir plataforma de cereais',()=>{
   if(!canSwap())return;
   const {x,z,yaw}=looseGrain;
   if(!headerClear(x-1.35*Math.sin(yaw),z-1.35*Math.cos(yaw),yaw,next)){
    lines('Sem espaço para esta plataforma. Reengate e solte em local aberto.');return;
   }
   if(!g.visual.exchange(next.factory,gradeTractor(looseGrain,'combine')))return;
   selectedHead=next;g.separated=true;save();closePanel();syncDrive(farm.get(g.id));
   vehicleQuickNotice(next.label+' · avance para engatar');
  });
  swap.disabled=!canSwap();row.append(swap);
  lines(swap.disabled?'Com o motor ligado, recue um pouco e pare para trocar.':'O depósito recolhe a atual e entrega a outra no mesmo ponto.');
 }
 panelBody.append(row);
}
let lastManualCombine=null,parkedManual=null,compactDriveBlock=null;
const compactBlockText={
 boundary:'Fim do mapa. Vire ou dê ré.',
 water:'O solo está alagado. Use a estrada para atravessar.',
 solid:'Estrutura da fazenda no caminho.',
 implement:'Implemento estacionado no caminho.',implementSpace:'Falta espaço para o implemento passar.',
 combine:'A colheitadeira está no caminho do trator ou da carretinha.',
 trailer:'A carretinha estacionada está no caminho.',
 hitch:'A carretinha dobrou no engate. Endireite o volante e avance devagar.'
};
const compactHitch=el('compactHitch'),compactTip=el('compactTip'),compactWork=el('compactWork'),compactSwitch=el('compactSwitch'),cartUnload=el('cartUnload');
const trialMoney=n=>'R$ '+n.toLocaleString('pt-BR');
const quietWeather=matchMedia('(prefers-reduced-motion: reduce)').matches;
const settings={trees:1,grass:.62,reach:.84,water:true,contact:false,detail:1,particles:'off'};
const mobileDisplay=typeof navigator!=='undefined'&&(/Android|iPhone|iPad/i.test(navigator.userAgent??'')||matchMedia('(pointer: coarse)').matches);
let perfMode=performanceMode(null,mobileDisplay);
try{perfMode=performanceMode(localStorage.getItem(AGRO_PERFORMANCE_KEY),mobileDisplay);}catch{}
const perfGate=createFrameGate();
// Gráficos: preferência do aparelho, separada dos saves.
const gfxStore=(()=>{try{return localStorage;}catch{return null;}})();
let graphics=null,gfx=readGraphics(gfxStore,mobileDisplay),gfxNote='',gfxTrial=0,fpsFrames=0,fpsSince=0;
const gfxGuard=createTrialGuard(gfxStore);
function gfxFallback(note){gfx={...GRAPHICS_PRESETS.classic.values};writeGraphics(gfxStore,gfx);gfxGuard.end();gfxNote=note;}
if(gfxGuard.failed)gfxFallback('Os gráficos voltaram à Clássica porque o jogo fechou logo depois da última mudança.');
function syncGraphics(){
 Object.assign(settings,PLANTS[gfx.plants],{water:gfx.water==='on'});env?.configure(settings);
 // Só protege o que pode travar o aparelho; a marca sai sozinha depois de alguns segundos de jogo.
 if(gfx.light==='classic'&&gfx.shadows==='off'){gfxGuard.end();gfxTrial=0;}else{gfxGuard.begin();gfxTrial=8;}
 el('fpsMeter').hidden=gfx.fps!=='on';fpsFrames=fpsSince=0;
}
function changeGraphics(next){
 const scaled=next.scale!==gfx.scale;gfx=next;gfxNote='';writeGraphics(gfxStore,gfx);
 syncGraphics();if(scaled)applyPerformance();graphics?.configure(gfx);
}
function showGraphics(){
 showPanel('Gráficos');panel.dataset.graphics='true';
 buildGraphicsPanel(panelBody,{get:()=>gfx,change:changeGraphics,note:gfxNote||(graphics&&!graphics.full?'Este aparelho não oferece os efeitos avançados. Sombras e cenário continuam disponíveis.':'')});
 panelBody.append(button('Desempenho e temperatura',showPerformance),button('Voltar',mode==='map'||title?.open?showGameMenu:closePanel));
}
function graphicsFrame(now,dt){
 if(gfxTrial>0&&(gfxTrial-=dt)<=0)gfxGuard.end();
 if(gfx.fps!=='on')return;
 fpsFrames++;fpsSince||=now;
 if(now-fpsSince>=500){uiText(el('fpsMeter'),Math.round((fpsFrames-1)*1000/(now-fpsSince))+' FPS');fpsFrames=1;fpsSince=now;}
}
function applyPerformance(){renderer?.setPixelRatio(Math.min(Math.min(devicePixelRatio||1,AGRO_PERFORMANCE[perfMode].ratio)*Number(gfx.scale)/100,2.5));renderer?.setSize(innerWidth,innerHeight);perfGate.reset();}
function showPerformance(){
 showPanel('Desempenho e temperatura');lines('Economia limita a 30 FPS e reduz a resolução de renderização; a física, as máquinas e o mapa continuam completos. Se o celular aquecer demais, pause o jogo e deixe esfriar.');
 for(const [id,p] of Object.entries(AGRO_PERFORMANCE)){
  const b=button(p.name+(perfMode===id?' · ativo':''),()=>{perfMode=id;try{localStorage.setItem(AGRO_PERFORMANCE_KEY,id);}catch{}applyPerformance();showPerformance();});b.setAttribute('aria-pressed',String(perfMode===id));panelBody.append(b);
 }
 panelBody.append(button('Voltar',mode==='map'||title?.open?showGameMenu:closePanel));
}

function compatibleProgress(s){
 return s?.version===1&&s.seed===map.seed&&Number.isSafeInteger(s.clock)&&s.clock>=0&&
   Number.isInteger(s.starterId)&&s.starterId>=0&&!!s.farm;
}
function loadProgress(){
 if(isCoop)return null;
 try{
  const raw=localStorage.getItem(AGRO_SAVE_KEY);if(!raw)return null;
  const s=JSON.parse(raw);
  activeRun=s?.run??null;
  if(s?.fresh===true&&s.version===1&&s.seed===map.seed&&typeof activeRun==='string')return null;
  if(!compatibleProgress(s))throw Error('Save inválido');
  return keepGrowth(s);
 }catch{saveLocked=true;return null;}
}
function snapshotProgress(){
 const p=tractorDrive?.pose??tractorPose;
 return JSON.stringify({version:1,...(dayClock&&!isCoop?{day:dayClock.snapshot()}:{}),...(nightFigure?.snapshot()?{figure:nightFigure.snapshot()}:{}),...(keepsake?.snapshot()?{keepsake:keepsake.snapshot()}:{}),...(posts?{posts:posts.snapshot()}:{}),...(nightCaller?.snapshot()?{caller:nightCaller.snapshot()}:{}),...(dawn?.snapshot()?{dawn:dawn.snapshot()}:{}),...(board?{board:board.snapshot()}:{}),...(upkeep?{upkeep:upkeep.snapshot()}:{}),...(scrapped.size?{scrapped:[...scrapped]}:{}),...(serviceBook.size?{serviced:serviceBook.snapshot()}:{}),...(grime.size?{grime:grime.snapshot()}:{}),...(grime.paidList.length?{washPaid:grime.paidList}:{}),...(prices&&campaign?.state().tractor?{prices:prices.snapshot()}:{}),run:activeRun,seed:map.seed,clock:world.getClock(),growth:GROWTH_PACE,starterId,marketHall:!!marketView,oldVillage:env?.villageSnapshot(),farm:farm.snapshot(),logistics:logistics?.snapshot(),weather:weather?.snapshot(),verts:verts?.site,combineTransit,fleetPos:Object.fromEntries(Object.entries(campAux).map(([id,v])=>[id,{...(v.controller?.parkPose?.()??{x:v.pose.x,z:v.pose.z,yaw:v.pose.yaw}),tool:v.tool,...v.fab?.snapshot(),...(v.id==='mineHauler'?{process:v.process.snapshot()}:v.id==='bucketwheel'?{arm:v.arm,process:v.process.snapshot()}:v.id==='excavator'?{arm:v.arm}:v.id==='backhoe'?{joints:v.joints}:v.id==='meca'?{grip:v.grip?.snapshot()}:{})}])),...(isCampaign?{campaign:campaign.state(),walker:walk??campWalker,arrival:campArrival,introKit:campKit,tractorTaught:campTractorTaught,guide:{...campGuide},campSites,campHome,lands:lands?.snapshot(),...(fabPool?{implements:implementRows(fabPool)}:{}),...(spares?.list.length?{spares:spares.snapshot()}:{})}:{}),helpers:helpers?.snapshot(),itinerary:helpers?.itinerary(),millTrial:millTrial?.state(),flourContract:flourContract?.snapshot(),shopOrders:shopOrders?.snapshot(),raptorDeal:raptorDeal?.snapshot(),raptor:ownsRaptor()?{...raptorDrive?.snapshot(),headlights:raptorLights,destination:raptorNav?.key??null}:null,haul:haul?.snapshot(),compact:compactHaul?.snapshot(),compactTools:compactRack?.snapshot(compactHaul?.pose),largeTools:largeRack?.snapshot(tractorDrive?.pose??tractorPose),combineHeader:selectedHead.id,looseGrain,lastManualCombine:mode==='combine'?{id:drive.id,x:drive.d.x,z:drive.d.z,yaw:drive.d.yaw}:lastManualCombine,combinePark,airstrip,airplane:planeState?planeSnapshot(planeState,isSandbox):null,planeInvert,earth:earth?.snapshot(),...(holiday?{holiday:holiday.snapshot()}:{}),...(isSandbox?{fallenTrees:sandboxTrees?.snapshot()??[],removedTrees:sandboxTrees?.removedSnapshot()??[],vortexCleared:env?.vortexSnapshot()??[],roadsBuilt:sandboxRoads?.snapshot()??[],roadsRemoved:sandboxSurfaces?.snapshot()??[],course:raptorCircuit,sandboxRocks:raptorTrail?.rocks,movedStones:env?.stoneSnapshot(),demolition:demolition?.snapshot()??[],fleetDamage:fleetDamage?.snapshot()??[],runwayRemoved}:{}),...(isWaterMap?{irrigation:irrigation?.snapshot(farm)??[]}:{}),loaderPose:tractor?.loaderPose,tractorPose:p?{x:p.x,z:p.z,yaw:p.yaw}:null});
}
function readActiveRun(raw){return raw?JSON.parse(raw)?.run??null:null;}
// Devolve se a partida ficou mesmo gravada.
function save(manual=false){
 if(restarting||isCoop)return false;
 if(saveLocked){if(manual)announce('O save antigo está protegido porque não foi possível carregá-lo.');return false;}
 try{
  if(readActiveRun(localStorage.getItem(AGRO_SAVE_KEY))!==activeRun){
   if(manual)announce('A partida mudou em outra aba. Recarregue antes de salvar.');
   return false;
  }
  localStorage.setItem(AGRO_SAVE_KEY,snapshotProgress());
  if(manual)announce('Partida agrícola salva neste navegador.');
  return true;
 }catch{if(manual)announce('O navegador não conseguiu gravar a partida.');return false;}
}
// Antes de atualizar: devolve '' quando a partida está segura, ou o motivo para não recarregar.
function saveForUpdate(){
 if(restarting)return 'O jogo já está recarregando.';
 // Sala e save protegido não gravam nada: o que está no navegador continua como está.
 if(!isCoop&&!saveLocked&&!save())return 'Não foi possível salvar. A partida pode estar aberta em outra aba, ou o navegador está sem espaço.';
 restarting=true;return '';
}
function previousProgress(){
 try{
  const s=JSON.parse(localStorage.getItem(AGRO_PREVIOUS_KEY));
  return compatibleProgress(s)?s:null;
 }catch{return null;}
}
function changeProgress(restore,notice){
 if(restarting)return;
 try{
  const raw=localStorage.getItem(AGRO_SAVE_KEY);
  if(!saveLocked&&readActiveRun(raw)!==activeRun){
   uiText(notice,'A partida mudou em outra aba. Recarregue a página e tente novamente.');
   return;
  }
  const target=restore?previousProgress():{version:1,seed:map.seed,fresh:true};
  if(!target){uiText(notice,'Não foi possível recuperar a partida anterior.');return;}
  const run=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  // Keep the current game intact until the local backup and restart marker are written.
  const oldBackup=localStorage.getItem(AGRO_PREVIOUS_KEY),backup=saveLocked?raw:snapshotProgress();
  if(backup)localStorage.setItem(AGRO_PREVIOUS_KEY,backup);
  try{localStorage.setItem(AGRO_SAVE_KEY,JSON.stringify({...target,run}));}
  catch(error){
   if(oldBackup===null)localStorage.removeItem(AGRO_PREVIOUS_KEY);
   else localStorage.setItem(AGRO_PREVIOUS_KEY,oldBackup);
   throw error;
  }
  restarting=true;skipTitleOnce();
 }catch{
  uiText(notice,'O navegador não conseguiu gravar a cópia. A partida não foi trocada. Libere espaço e tente de novo.');
  return;
 }
 location.reload();
}
function confirmProgress(restore=false){
 showPanel(restore?'Recuperar partida anterior?':'Começar do zero?');
 lines(restore
  ?'A última partida guardada neste navegador volta a ser a atual. A partida de agora fica guardada no lugar dela.'
  :'Você volta ao campo e aos veículos de início. A partida atual fica guardada neste navegador como a última partida anterior.');
 const row=document.createElement('div');row.className='rows';
 const confirm=button(restore?'Recuperar partida':'Começar do zero',()=>changeProgress(restore,notice));
 confirm.className='reset-confirm';
 const cancel=button('Cancelar',closePanel);cancel.setAttribute('autofocus','');
 const notice=document.createElement('p');notice.setAttribute('role','status');
 row.append(cancel,confirm);panelBody.append(row,notice);
}
function panelGroup(title){
 const head=document.createElement('h3'),row=document.createElement('div');head.className='panel-group';head.textContent=title;row.className='rows';
 panelBody.append(head,row);return row;
}
const GAME_MODES=[
 {id:'career',name:'Carreira',url:'./?modo=carreira&v=01233',about:'Plante, venda a produção e compre suas máquinas.'},
 {id:'sandbox',name:'Sandbox',url:'./?modo=sandbox&v=01233',about:'Todas as máquinas liberadas para experimentar.'}
];
// Só lê a outra partida, para dizer se ela existe; quem abre e grava é o próprio modo.
function hasProgress(id){
 try{const s=JSON.parse(localStorage.getItem(LAB_SAVE_KEY+'.'+id));return !!s&&s.fresh!==true;}catch{return true;}
}
function openMode(target,force=false){
 if(restarting)return;
 if(!force&&!save()){
  showPanel('Trocar sem salvar?');
  lines(saveLocked?'Esta partida não pôde ser carregada e está protegida: o que você fez agora não será gravado.':'Não foi possível salvar esta partida. Ela pode estar aberta em outra aba, ou o navegador está sem espaço. Se trocar agora, você perde o que fez desde o último salvamento.');
  const row=document.createElement('div');row.className='rows';panelBody.append(row);
  const cancel=button('Continuar jogando',closePanel),go=button('Trocar sem salvar',()=>openMode(target,true));
  cancel.setAttribute('autofocus','');go.className='reset-confirm';row.append(cancel,go);
  return;
 }
 restarting=true;if(target.id)skipTitleOnce();
 showPanel('Abrindo '+target.name+'…');
 // replace: o "voltar" do navegador não pode reabrir esta partida antiga e gravar por cima.
 location.replace(target.url);
}
function showModes(){
 endLogisticsBuild();setMark(false);
 showPanel('Modo de jogo');
 const list=document.createElement('div');list.className='vehicle-list';panelBody.append(list);
 for(const m of GAME_MODES){
  const current=(m.id==='career')===isCampaign;
  vehicleCard(list,m.name+(current?' · jogando agora':''),m.about+(current?'':hasProgress(m.id)?' Continua de onde você parou.':' Começa uma partida nova.'),current?null:()=>openMode(m));
 }
 lines('Cada modo tem a sua própria partida. A atual é salva antes da troca.');
}
// ---- Menu inicial ----
// O jogo fica parado atrás dele: nem relógio, nem plantação, nem contas andam.
let title=null,titleFrames=3;
// Partida que ainda nem passou da abertura conta como nova.
function started(id){try{return hasProgress(id)&&JSON.parse(localStorage.getItem(LAB_SAVE_KEY+'.'+id)).arrival!=='cinematic';}catch{return hasProgress(id);}}
function startTitle(){
 const here=isCampaign?'career':'sandbox';
 title=createTitle({modes:GAME_MODES,current:here,hasProgress:started,
  play(){keys.clear();last=0;},
  // Nada mudou na partida enquanto o menu está aberto, então não há o que salvar antes de trocar.
  open(m){restarting=true;skipTitleOnce();location.replace(m.url);},
  options:showGameMenu,
  quit(){if(document.fullscreenElement)document.exitFullscreen?.().catch?.(()=>{});setTimeout(()=>window.close(),60);}});
}
function showGameMenu(){
 endLogisticsBuild();
 showPanel('Configurações');
 panelGroup('Aparelho').append(button('Gráficos',showGraphics),button('Desempenho e temperatura',showPerformance));
 const row=panelGroup('Partida'),reset=button('Começar do zero',()=>confirmProgress());reset.className='reset-confirm';
 if(previousProgress())row.append(button('Recuperar partida anterior',()=>confirmProgress(true)));
 row.append(reset);
 lines('Seu progresso é salvo neste navegador. Carreira e Sandbox têm partidas separadas.');
}
// Serviço à mão do campo atual: regar entra enquanto a planta cresce.
const handTask=p=>handJob(farm,p)??(isCampaign&&farm.dryByHand(p)?'water':null);
const growing=stage=>stage==='grow'||stage==='water'||stage==='well';
const byWell=()=>!!campSites?.well&&campaign.waterStock()<WATER_CAN&&campNear(campSites.well,1.9);
const handLabel=(task,p)=>task==='water'?'Regar com o regador':task==='plow'?'Arar com enxada':task==='seed'?'Semear à mão':'Colher '+cropName(p).toLowerCase();
// Produtos das máquinas de beneficiar: só aparecem quando existem.
function campaignProducts(s){return [['Farinha no saco',s.flour],['Fubá no saco',s.goods.cornmeal],['Óleo de canola',s.goods.oil]].filter(([,n])=>n);}
const truckRow=()=>[({flour:'Farinha',cornmeal:'Fubá',oil:'Óleo'})[haul?.cargo?haul.item:'flour']+' no caminhão',haul?.cargo??0];
const cartRow=()=>[LOGISTICS_CROPS[compactHaul?.cargo?compactHaul.crop:'wheat']+' na carretinha',compactHaul?.cargo??0];
function campaignStock(){
 const s=campaign.state(),bags=farm.baggedCrops();
 showPanel('Estoque');
 inventoryRows([['Saldo',trialMoney(s.cash)],...Object.entries(CAMP_CHAINS).filter(([crop])=>crop==='wheat'||s.tractor||bags[crop]).map(([crop,r])=>[r.crop+' no saco',bags[crop]??0]),...campaignProducts(s),
  ...Object.entries(s.seeds).filter(([k,n])=>k==='wheat'||n).map(([k,n])=>['Sementes de '+cropName({crop:k}).toLowerCase(),n]),
  ...(campaign.spreads()?[['Adubo (células)',campaign.fertilizerStock()]]:[]),
  ...(s.tractor?[cartRow()]:[]),...(campOwned('truck')?[truckRow()]:[])]);
 lines('Leve a colheita ao Mercado Agrícola. Ele compra o grão direto do saco.');
 const row=document.createElement('div');row.className='rows';panelBody.append(row);
 row.append(button('Ver Mercado Agrícola',()=>campNear(campSites.market)?campaignMarket():campaignLocate('market')));
 if(upkeep)row.append(button('Contas da fazenda · '+billLine(),farmBills));
}
function campaignCropMenu(note=''){
 const p=farm.get(starterId);if(!p){campaignFields();return;}
 showPanel('O que plantar?');
 lines(note||'Campo atual: '+cropName(p)+'. Escolha antes de começar a semear. Pode colher à mão ou, quando tiver, com a colheitadeira.');
 const row=document.createElement('div');row.className='rows';
 for(const [crop,r] of Object.entries(CAMP_CHAINS)){
  const b=button(r.crop+' · '+priceNow(r.item)+' · '+campaign.seedStock(crop)+' sementes',()=>{
   if(!campaign.state().tractor||!farm.setCrop(starterId,crop)){
    campaignCropMenu('Termine a safra atual e esvazie o tanque da colheitadeira antes de trocar.');return;
   }
   handActive=false;handCell=-1;
   refresh(farm.get(starterId));save();campaignCropMenu('Cultura escolhida: '+r.crop+'.'+(campaign.seedStock(crop)<seedNeed(farm.get(starterId))?' Faltam sementes: compre no Mercado Agrícola.':''));
  });
  b.disabled=p.crop===crop||p.plantedAt!==null||p.cover.includes('2')||!!p.tank;
  row.append(b);
 }
 row.append(button('Comprar sementes',()=>campNear(campSites.market)?campaignSeeds():campaignVisit('market')),button('Voltar ao objetivo',()=>campaignGuide()));panelBody.append(row);
}
function fieldPoint(p){
 const x=p.x+(p.width-1)/2,z=p.z+(p.depth-1)/2;
 if(!p.expanded||farm.at(Math.round(x),Math.round(z))?.id===p.id)return {x,z};
 let best=Infinity,point;
 for(let i=0;i<p.cover.length;i++)if(p.cover[i]!=='.'){
  const a=p.x+i%p.width,b=p.z+Math.floor(i/p.width),d=(x-a)**2+(z-b)**2;
  if(d<best){best=d;point={x:a,z:b};}
 }
 return point;
}
function campaignPoint(kind){
 if(kind==='board')return boardView?.front;if(kind==='workshop')return shed?.front;
 if(kind==='shop'||kind==='market'||kind==='well')return campSites?.[kind];
 if(kind==='saleCompact'||kind==='saleCombine')return verts?.bayPose(kind==='saleCompact'?'compact':'combine');
 if(kind==='tractor')return compactHaul?.pose;
 if(kind in CAMP_FLEET)return campVehiclePose(kind);
 if(kind==='combine')return lastManualCombine;
 if(kind==='dock')return campaignDockPoint();
 if(kind==='house')return campHome&&localPoint(campHome,doorCenter.x,doorCenter.z);
 const p=farm.get(starterId);
 return p?fieldPoint(p):map.spawn;
}
function finishArrival(){
 if(campArrival!=='cinematic')return;
 campArrival='house';
 el('arrivalScene').hidden=true;quickMenu.hidden=false;
 campFilm.park();
 campWalker=campFilm.walkStart();
 goHome();startWalk();save();
}
function updateArrival(dt){
 campTime=Math.min(ARRIVAL_SECONDS,campTime+dt);
 campFilm.render(campTime,camera);
 campHomeVisual?.userData.setNear(false); // Na abertura só se vê a casa por fora.
 if(campTime>=ARRIVAL_SECONDS){finishArrival();return;}
 uiText(el('arrivalCaption'),campTime<2.4?'Chegada à fazenda':campTime>ARRIVAL_CAP+2.76?'Agora é a pé.':'');
}
function openHouseMural(){
 if(!walk||!campHome||campArrival!=='house'){campaignGuide();return;}
 const t=introTarget(campHome,walk,campKit);
 if(!t.ready)return;
 if(t.id==='tools')campKit.tools=true;
 else if(t.id==='seeds'&&campKit.tools){campKit.seeds=true;campArrival='farm';campaign.receiveSeeds('wheat',STARTER_SEEDS);}
 campHomeVisual?.userData.setKit(campKit);
 campMarker.visible=false;closePanel();campaignWalkStatus();save();
}
const careerProject=new T.Vector3(),careerEye=new T.Vector3();
// Uma linha de situação e a próxima ação dentro do trator pequeno e da colheitadeira.
function vehicleHint(){
 const usable=b=>b&&!b.hidden&&!b.disabled;
 const p=farm.get(isCombine()?drive.id:starterId);
 const out={label:'VEÍCULO',title:campGuide.done?isCombine()?'Colheitadeira':'Trator pequeno':campaignGoal().title,instruction:el('operationInfo').textContent,button:null};
 if(isCombine()){
  const left=farm.secondsLeft(p);
  if(p.plantedAt!==null&&left>0&&!p.tank)out.instruction='Cultura ainda verde · faltam '+growTime(left);
  else out.instruction=drive.brief??out.instruction;
  out.button=[unload,cartUnload,implement].find(usable)??null;
  return out;
 }
 const cart=compactHaul.attached,tool=compactRack.attached;
 out.button=[compactTip,...(tool?[compactWork]:cart?[]:[compactHitch])].find(usable)??null;
 if(tool&&compactRack.lowered&&p){
  const c=farm.coverage(p);const done=tool==='plow'?p.area-c.raw:c.seeded;
  out.instruction=(tool==='plow'?'Arado: ':'Semeado: ')+done+'/'+p.area+' · '+(done<p.area?'avance pelas fileiras':tool==='plow'?'troque pela semeadeira no pátio':'campo completo');
  if(compactWorkNote)out.instruction=compactWorkNote;
 }
 if(!tractorLessonOpen(p))return out;
 if(cart&&compactHaul.cargo){out.title='Carretinha carregada';return out;}
 out.label='AULA DO TRATOR';
 const d=compactHaul.pose,dx=p.x+(p.width-1)/2-d.x,dz=p.z+(p.depth-1)/2-d.z,far=Math.hypot(dx,dz);
 if(cart){out.title='1/4 · Solte a carretinha';out.instruction='Pare e toque no botão';out.button=usable(compactHitch)?compactHitch:null;}
 else if(!tool){
  const near=compactRack.status(d,false);
  out.title='2/4 · Engate o arado';out.instruction=near.id==='seed'?'Esta é a semeadeira. O arado está na vaga ao lado':near.id?'Alinhe os pinos e dê ré para engatar automaticamente':toolYardNote(compactYard,d);
  out.button=null;
 }else if(tool==='seed'){out.title='2/4 · Engate o arado';out.instruction='Devolva a semeadeira ao pátio e engate o arado';out.button=null;}
 else if(!compactRack.lowered){
  const side=Math.cos(driverRightAngle(d.yaw,Math.atan2(dx,dz)))>.65?'à frente':Math.sin(driverRightAngle(d.yaw,Math.atan2(dx,dz)))>.28?'à direita':Math.sin(driverRightAngle(d.yaw,Math.atan2(dx,dz)))<-.28?'à esquerda':'atrás';
  const there=far<Math.max(p.width,p.depth)/2+3.5;
  out.title='3/4 · '+(there?'Baixe o arado':'Leve o arado ao campo');out.instruction=there?'Pare antes das fileiras e toque no botão':'Campo a '+Math.round(far)+' m '+side;
  if(!there)out.button=null;
 }else out.title='4/4 · Are o campo';
 return out;
}
function updateVehicleGuide(){
 const guide=el('careerGuide'),action=el('careerAction');
 el('careerFocus').hidden=el('careerCrop').hidden=true;vehicleAction=null;
 if(panel.open||document.body.dataset.menuOpen==='true'){guide.hidden=action.hidden=true;return;}
 const t=vehicleHint();if(last<exitNoticeUntil)t.instruction=exitNotice;guide.hidden=false;
 uiText(el('careerLabel'),t.label);uiText(el('careerStep'),t.title);uiText(el('careerInstruction'),t.instruction);
 vehicleAction=t.button;action.hidden=!t.button;if(t.button)uiText(action,t.button.textContent);
}
let vehicleAction=null;
function updateCareerGuide(){
 if(isCompact()&&compactHaul?.pose||isCombine()&&drive){updateVehicleGuide();return;}
 const guide=el('careerGuide'),marker=el('careerFocus'),action=el('careerAction'),crop=el('careerCrop');vehicleAction=null;
 if(!isCampaign||!walk||orderView||keepView||dawn?.figure||servicing||washing||!careerHint||panel.open||document.body.dataset.menuOpen==='true'){
  guide.hidden=marker.hidden=action.hidden=crop.hidden=true;return;
 }
 // Guia concluído: o cartão só aparece quando há algo a fazer ali mesmo, ou no caminho de uma visita pedida.
 if(campGuide.done&&careerHint.stage!=='visit'&&careerHint.stage!=='leave'&&(!careerHint.ready||careerHint.stage==='grow')){
  guide.hidden=marker.hidden=action.hidden=crop.hidden=true;return;
 }
 const t=careerHint;guide.hidden=false;crop.hidden=!t.pick;uiText(el('careerLabel'),goalLabel().toUpperCase());uiText(el('careerStep'),t.title);
 const dist=t.point?Math.hypot(t.point.x-walk.x,t.point.z-walk.z):0;
 let where='';
 if(t.point&&!t.ready){
  const dx=t.point.x-walk.x,dz=t.point.z-walk.z,delta=Math.atan2(dx,-dz)-walk.yaw,
   angle=Math.atan2(Math.sin(delta),Math.cos(delta));
  where=(Math.abs(angle)<.55?'↑ Em frente':angle>2.4||angle< -2.4?'↶ Atrás':angle>0?'→ À direita':'← À esquerda')+' · '+Math.max(1,Math.ceil(dist))+' m';
 }
 uiText(el('careerInstruction'),t.ready?t.instruction:[where,t.instruction].filter(Boolean).join(' · '));
 action.hidden=!t.action||!t.ready;
 if(!action.hidden)uiText(action,t.action);
 marker.hidden=true;
 if(!t.point||t.stage==='grow')return;
 careerProject.set(t.point.x,t.y,t.point.z);careerEye.copy(careerProject).applyMatrix4(camera.matrixWorldInverse);
 if(careerEye.z>=-.05)return;
 careerProject.project(camera);
 if(Math.abs(careerProject.x)>.87||Math.abs(careerProject.y)>.70)return;
 marker.hidden=false;
 marker.style.left=(50+careerProject.x*50).toFixed(2)+'%';marker.style.top=(50-careerProject.y*50).toFixed(2)+'%';
 marker.disabled=!t.ready||!t.action;uiText(marker,t.marker??'Objetivo');
}
function careerAction(){
 if(vehicleAction){const b=vehicleAction;if(!b.hidden&&!b.disabled&&!panel.open)b.onclick();updateCareerGuide();return;}
 if(!isCampaign||!walk||!careerHint?.ready||panel.open)return;
 if(campArrival==='house'){openHouseMural();return;}
 if(careerHint.stage==='createField'){beginFieldMark();return;}
 if(careerHint.switchTo){
  const id=careerHint.switchTo;
  if(selectCareerField(id))campaignWalkStatus();else campaignField(id,'Descarregue o tanque da colheitadeira do campo atual antes de trocar.');
  return;
 }
 if(careerHint.hand){toggleHand();return;}
 if(careerHint.stage==='grow'){campaignGuide();return;}
 inspectAhead();
}
const campNear=(point,r=2.2)=>!!(walk&&point&&(Math.hypot(walk.x-point.x,walk.z-point.z)<=r||point===campSites?.market&&marketView?.service(walk.x,walk.z)||point===campSites?.shop&&verts?.inside(walk.x,walk.z)));
const campLessons={
  createField:['field','Demarque um campo','Escolha dois cantos de um terreno livre e confirme a nova área.'],
  seeds:['market','Compre sementes','Vá ao Mercado Agrícola e toque em Comprar sementes. Cada semente planta uma célula.'],
  plow:['field','1/5 · Prepare a terra','Use o analógico esquerdo pra chegar ao campo. Toque em Arar com enxada e ande por cada fileira.'],
  seed:['field','2/5 · Semeie o trigo','Toque em Semear à mão. Passe em todas as fileiras, igual fez com a enxada.'],
  grow:['field','3/5 · Espere o trigo crescer','Enquanto isso, visite o mercado ou a concessionária.'],
  water:['field','3/5 · Regue o trigo','Opcional: planta regada rende até 25% a mais. Passe pelas fileiras com o regador. A chuva rega metade.'],
  well:['well','Encha o regador','Vá até o poço e toque em Encher regador. Se preferir, só espere a planta crescer.'],
  harvest:['field','4/5 · Colha o trigo','Toque em Colher trigo e ande pelas fileiras. O trigo vai pro seu saco.'],
  sell:['market','5/5 · Venda o trigo','Siga o losango amarelo até o Mercado Agrícola e toque em Vender trigo. Você recebe o dinheiro no balcão.'],
  offer:['market','Primeira venda feita!','Abra o Mercado Agrícola e veja a encomenda de '+FIRST_ORDER_FLOUR+' unidades de trigo. Ela é opcional e paga um bônus.'],
  deliver:['market','Entregue a encomenda','Leve o trigo ao Mercado Agrícola e toque em Entregar encomenda.'],
  buyCombine:['saleCombine','Compre sua colheitadeira','Chegue perto da colheitadeira no pátio da Concessionária Verts e toque em Comprar. Depois leve até o campo.'],
  driveCombine:['combine','Use a colheitadeira','Entre na colheitadeira, baixe a plataforma e avance pela lavoura madura com a plataforma correta.'],
  collect:['dock','Recolha o trigo da doca','Aproxime-se da doca a pé e toque em Recolher trigo para colocar a carga no saco.'],
  buy:['saleCompact','Compre seu primeiro trator','Chegue perto do trator pequeno, na vaga amarela da Concessionária Verts, e toque em Comprar. Depois entre e leve para a fazenda.'],
};
function campaignGoal(p=farm.get(starterId)){
 const state=campaign.state(),stage=campaignLesson(farm,p,state,{byHand:handActive,offerSeen:campGuide.offerSeen});
 const lesson=tractorLessonOpen(p);
 if(campArrival==='house')return {kind:'house',title:campKit.tools?'Pegue as sementes no baú':'Entre na cabana e pegue as ferramentas',detail:'Siga o marcador. Use o analógico para andar e arraste a tela para olhar.',stage:'house'};
 let [kind,title,detail]=campLessons[stage];
 if(!verts&&kind.startsWith('sale'))kind='shop';
 const culture=p?cropName(p).toLowerCase():'trigo';
 if(p&&p.crop!=='wheat'&&['seed','grow','water','harvest'].includes(stage)){
  title=title.replace('o trigo',(p.crop==='canola'?'a ':'o ')+culture);
  if(stage!=='water')detail=stage==='harvest'?'Ative '+handLabel('harvest',p)+' e passe pelas fileiras maduras.':stage==='seed'?'Toque em Semear à mão e passe em todas as fileiras.':'Enquanto cresce, visite o mercado ou a concessionária.';
 }
 if(stage==='seeds')title='Compre sementes de '+culture;
 if(state.tractor&&stage==='sell'){title='Venda sua colheita';detail='Leve os grãos do saco até o Mercado Agrícola.';}
 if(stage==='driveCombine')detail='Use Cereais para trigo e canola ou M8 para milho. Alinhe o lado da escada com a doca para descarregar.';
 if(stage==='collect'){title='Recolha os grãos da doca';detail='Aproxime-se a pé e toque em Recolher grãos.';}
 if(stage==='plow'&&lesson&&!handActive&&!nearField(p))return {kind:'tractor',title:'Conheça seu trator',detail:'Aproxime-se do trator e toque em Entrar. Se preferir, continue com a enxada no campo.',stage:'tractor'};
 return {kind,title:state.sold?title.replace(/^\d\/5 · /,''):title,detail:growing(stage)?'Faltam '+growTime(farm.secondsLeft(p))+'. '+detail:detail,stage};
}
// Aula opcional do primeiro trator: só enquanto há terra para arar no campo atual.
function tractorLessonOpen(p){
 if(!isCampaign||!p||campTractorTaught||campGuide.done||!campaign.state().tractor)return false;
 const open=handJob(farm,p)==='plow';
 // Campo da aula arado, com trator ou enxada: a aula acabou e não volta na próxima safra.
 if(open)campLessonField=p.id;else if(campLessonField===p.id)endTractorLesson();
 return open;
}
// Meta do momento: mostra o avanço, para a safra seguinte não parecer o tutorial de novo.
function goalLabel(){
 const s=campaign.state(),toward=(name,price)=>'Rumo '+name+' · '+trialMoney(Math.min(s.cash,price))+' de '+trialMoney(price);
 return campGuide.done?'Fazenda':!s.sold?'Tutorial':!s.tractor?toward('ao trator',FIRST_TRACTOR_PRICE):!s.combine?toward('à colheitadeira',FIRST_COMBINE_PRICE):'Objetivo';
}
function setGuide(on){campGuide.done=!on;campVisit=null;save();}
function nearField(p){
 if(!walk||walk.x<p.x-1.8||walk.x>p.x+p.width+.8||walk.z<p.z-1.8||walk.z>p.z+p.depth+.8)return false;
 if(!p.expanded)return true;
 for(let z=Math.ceil(walk.z-1.8);z<=walk.z+1.8;z++)for(let x=Math.ceil(walk.x-1.8);x<=walk.x+1.8;x++)if(farm.at(x,z)?.id===p.id)return true;
 return false;
}
function endTractorLesson(){if(campTractorTaught)return;campTractorTaught=true;save();}
const campName={tractor:'Trator',field:'Campo',shop:'Concessionária Verts',saleCompact:'Trator pequeno à venda',saleCombine:'Colheitadeira à venda',market:'Mercado Agrícola',house:'Casa',dock:'Doca do campo',combine:'Colheitadeira',well:'Poço',board:'Mural de encomendas',workshop:'Oficina agrícola'};
function campaignGuide(welcome=false){
 const state=campaign.state(),{kind,title,detail,stage}=campaignGoal();
 showPanel(welcome?'Sua primeira safra':'Meu objetivo');
 const over=campGuide.done&&!welcome;
 const goal=document.createElement('strong');goal.textContent=over?'Guia concluído':title;panelBody.append(goal);
 lines(over?'A fazenda é sua: plante o que quiser, compre terras e máquinas ou aceite pedidos no mural de encomendas, ao lado do Mercado Agrícola.':detail);
 if(!over&&!welcome&&state.sold&&!state.combine)lines(goalLabel()+'.');
 if(growing(stage)&&!welcome){
  const visits=document.createElement('div');visits.className='rows';panelBody.append(visits);
  visits.append(button('Visitar o mercado',()=>campaignVisit('market')),button('Visitar a concessionária',()=>campaignVisit('shop')));
 }
 if(welcome)lines('Você começa a pé, com sementes e ferramentas de mão. O primeiro objetivo é vender sua própria colheita.');
 else inventoryRows([['Saldo',trialMoney(state.cash)],...Object.entries(CAMP_CHAINS).filter(([crop])=>crop==='wheat'||state.tractor).map(([crop,r])=>[r.crop+' no saco',farm.baggedCrops()[crop]??0]),...campaignProducts(state),['Primeiro trator',state.tractor?'Comprado':trialMoney(FIRST_TRACTOR_PRICE)]]);
 if(upkeep&&!welcome)lines('Conta da fazenda: '+billLine()+'.');
 if(state.tractor&&!state.combine)lines('Próxima compra: Colheitadeira · '+trialMoney(state.cash)+' de '+trialMoney(FIRST_COMBINE_PRICE)+'.');
 if(state.order==='active')lines('Encomenda: '+Math.min(campaign.available(farm,'flour'),FIRST_ORDER_FLOUR)+'/'+FIRST_ORDER_FLOUR+' de trigo no saco.');
 const row=document.createElement('div');row.className='rows';
 const play=button(welcome?'Ir para o campo':walk?'Continuar a pé':'Começar a caminhar',()=>{if(!walk)startWalk();else closePanel();});play.className='helper-primary';row.append(play);
 if(stage==='tractor')row.append(button('Já sei usar o trator',()=>{endTractorLesson();closePanel();if(walk)campaignWalkStatus();}));
 if(!welcome&&campArrival!=='house')row.append(button(over?'Religar o guia':'Encerrar o guia',()=>{setGuide(over);if(walk)campaignWalkStatus();campaignGuide();}));
 if(!welcome&&!over&&stage!=='createField')row.append(button('Ver '+campName[kind]+' no mapa',()=>campaignLocate(kind)));
 row.append(button('Meus campos',campaignFields),button('Demarcar campo',beginFieldMark));
 if(state.tractor){
  const active=CAREER_ORDERS.filter(o=>state.contracts?.[o.id]==='active');
  if(active.length)lines('Missões aceitas: '+active.map(o=>o.name).join(' · ')+'. Entregue no Mercado Agrícola.');
  const mine=board?.active()??[];
  if(mine.length)lines('Pedidos do mural: '+mine.map(c=>c.who+', '+orderGoods(c)+', faltam '+minutes(c.seconds)).join(' · ')+'.');
  if(boardView)row.append(button('Ir até o mural de encomendas',()=>campaignVisit('board')));
  if(shopOrders.active)row.append(button('Pedido do caminhão · '+orderLine(),()=>showShopOrders()));
  const bags=farm.baggedCrops();
  lines('Grãos no saco: '+(stockText(bags)||'nenhum')+'.');
  if(farm.get(starterId))row.append(button('Escolher cultura',()=>campaignCropMenu()));
 }
 panelBody.append(row);
}
function campaignVisit(kind){
 campVisit=kind;
 if(!walk)startWalk();
 else{closePanel();campaignWalkStatus();}
}
function campaignLocate(kind){
 if(walk)leave();
 closePanel();
 const p=campaignPoint(kind);
 if(kind==='shop'&&verts){viewVerts();campVisit='shop';}else if(p)viewAt(p.x,p.z,9);
 announce('A câmera mostra o destino. Toque em Caminhar para ir até lá a pé.',['Caminhar',()=>startWalk()]);
}
function campaignWalkStatus(){
 const p=farm.get(starterId),t=handTask(p),btn=el('handTool');
 if(campHome&&campArrival==='house'){
  const target=introTarget(campHome,walk,campKit);
  const labels={door:['1/3 · Entre na cabana','Use o analógico para passar pela porta','Porta',null],
   tools:['2/3 · Pegue as ferramentas','Aproxime-se do suporte e toque no botão','Ferramentas','Pegar ferramentas'],
   seeds:['3/3 · Abra o baú','Aproxime-se e toque para pegar sementes de trigo','Baú de sementes','Abrir baú e pegar sementes']};
  const [title,instruction,marker,action]=labels[target.id];careerHint={...target,title,instruction,marker,action,stage:'house'};
  btn.hidden=true;handActive=false;campMarker.visible=false;
  const inspect=el('inspectWalk');inspect.classList.toggle('campaign-next',target.ready);uiText(inspect,target.ready?action:'Meu objetivo');
  uiText(el('operationTitle'),title);uiText(el('operationInfo'),instruction);
  camera.updateMatrixWorld();updateCareerGuide();
  return;
 }
 if(campHome&&insideHouse(campHome,walk.x,walk.z)){
  const title='Saia da cabana',instruction='Passe pela porta para continuar';
  btn.hidden=true;handActive=false;campMarker.visible=false;
  careerHint={title,instruction,stage:'leave',point:localPoint(campHome,doorCenter.x,doorCenter.z),y:1.35,ready:false,action:null,marker:'Porta'};
  const inspect=el('inspectWalk');inspect.classList.remove('campaign-next');uiText(inspect,'Meu objetivo');
  uiText(el('operationTitle'),title);uiText(el('operationInfo'),instruction);
  return;
 }
 if(!p){
  btn.hidden=true;handActive=false;const goal=campaignGoal(null),target=goal.kind==='field'?null:campaignPoint(goal.kind);
  const ready=goal.stage==='createField'||campNear(target),action=goal.stage==='createField'?'Demarcar novo campo':ready?'Abrir '+campName[goal.kind]:null;
  campMarker.visible=!!target&&!ready;if(campMarker.visible)campMarker.position.set(target.x,1.4+(campHome?houseFloor(campHome,target.x,target.z):0),target.z);
  careerHint={title:goal.title,stage:goal.stage,point:target,y:1.4,ready,action,instruction:goal.detail,marker:campName[goal.kind]};
  uiText(el('operationTitle'),goal.title);uiText(el('operationInfo'),goal.detail);uiText(el('inspectWalk'),action??'Meu objetivo');
  return;
 }
 const onField=farm.at(Math.round(walk.x),Math.round(walk.z))?.id===p.id;
 const nearby=nearField(p);
 btn.hidden=!nearby||!t;
 if(!t)handActive=false;
 if(t)uiText(btn,(handActive?'Parar · ':'')+handLabel(t,p));
 btn.setAttribute('aria-pressed',String(handActive));
 const place=campNear(campSites.market)?'Mercado Agrícola':campNear(campSites.shop)?campName.shop:campNear(compactHaul?.pose)?'Trator pequeno':null;
 const byDock=p.stock>0&&campNear(campaignDockPoint(),1.95);
 const byCombine=campaign.state().combine&&campNear(lastManualCombine,2.45);
 const inspect=el('inspectWalk'),v=campWalkVehicle();
 uiText(inspect,byWell()?'Encher regador':byDock?(p.crop==='wheat'&&!p.stockCrops?.corn&&!p.stockCrops?.canola?'Recolher trigo':'Recolher grãos'):byCombine?'Entrar na colheitadeira':verts?.yard(walk.x,walk.z)&&!place?'Inspecionar Verts':place?'Abrir '+place:v?'Entrar: '+vehicleName(v):'Meu objetivo');
 const goal=campaignGoal(p);
 if(!growing(goal.stage)&&!campGuide.done&&!['shop','board','workshop'].includes(campVisit))campVisit=null;
 const visiting=(['shop','board','workshop'].includes(campVisit)||growing(goal.stage)||campGuide.done)&&campVisit;
 const {kind,title,stage}=visiting?{kind:campVisit,title:'Visite a '+campName[campVisit],stage:'visit'}:goal;
 const target=campaignPoint(kind);
 const arrival=kind==='field'?nearby:campNear(target,kind==='tractor'?1.8:kind==='combine'?2.45:kind==='dock'?1.95:2.2);
 campMarker.visible=!arrival&&!!target&&stage!=='grow'&&(!campGuide.done||!!visiting);
 if(campMarker.visible)campMarker.position.set(target.x,(earth?.height(target.x,target.z)??0)+(kind==='field'?1.3:2.05),target.z);
 let where='';
 if(target&&!arrival&&stage!=='grow'){
  const dx=target.x-walk.x,dz=target.z-walk.z,angle=Math.atan2(dx,-dz)-walk.yaw;
  const bearing=Math.atan2(Math.sin(angle),Math.cos(angle));
  where=campName[kind]+' · '+Math.round(Math.hypot(dx,dz))+' células '+(Math.abs(bearing)<.56?'à frente':Math.abs(bearing)>2.55?'atrás':bearing>0?'à direita':'à esquerda');
 }
 const cov=farm.coverage(p),progress=t==='water'?(p.seasonArea??p.area)-farm.waterLeft(p):t==='plow'?p.area-cov.raw:t==='seed'?cov.seeded:(p.seasonArea??p.area)-cov.seeded;
 const toolNow=arrival&&stage===t,visitNow=arrival&&((kind==='well'&&byWell())||(kind==='dock'&&byDock)||(kind==='combine'&&byCombine)||(kind==='shop'||kind==='market')&&!!place);
 btn.classList.toggle('campaign-next',toolNow&&!handActive);
 inspect.classList.toggle('campaign-next',visitNow);
 const action=toolNow?(handActive?'Parar ferramenta':handLabel(t,p)):visitNow?inspect.textContent:stage==='grow'?'Meu objetivo':null;
 // Em pé noutro campo com trabalho pendente: oferece assumi-lo sem abrir o Menu.
 const here=farm.at(Math.round(walk.x),Math.round(walk.z)),hereJob=here&&here.id!==p.id&&!handActive&&!visitNow?handJob(farm,here):null;
 const canPick=toolNow&&t==='seed'&&!handActive&&campaign.state().tractor&&!p.cover.includes('2')&&!p.tank;
 careerHint={title,stage,point:target,y:(target?earth?.height(target.x,target.z)??0:0)+(kind==='field'?.65:1.4),
  ready:!!action,action,hand:toolNow,marker:campName[kind]??'Objetivo',
  instruction:toolNow?(handActive?'Passe pelas fileiras · '+progress+'/'+(p.seasonArea??p.area):stage==='water'?'Opcional: rende mais · colhe em '+growTime(farm.secondsLeft(p)):'Toque no botão para começar'):(visitNow?'Toque no botão destacado':stage==='grow'?'Aguarde '+growTime(farm.secondsLeft(p)):stage==='tractor'&&arrival?'Toque em Entrar para dirigir':'Use o analógico e siga o marcador')};
 if(canPick){careerHint.pick=true;careerHint.instruction='Semeie '+cropName(p).toLowerCase()+' ou escolha outra cultura';}
 if(hereJob){
  careerHint={...careerHint,title:'Campo '+here.id+' · '+({harvest:'pronto para colher',plow:'falta arar',seed:'falta semear'})[hereJob],point:null,ready:true,hand:false,pick:false,
   switchTo:here.id,action:'Cultivar este campo',instruction:'O objetivo está no Campo '+p.id+'. Toque para trocar'};
 }
 if(campGuide.done&&!toolNow&&!visitNow&&!visiting){uiText(el('operationTitle'),'A pé na fazenda');uiText(el('operationInfo'),'Guia concluído · Arraste a tela para olhar. Use o analógico para andar.');return;}
 uiText(el('operationTitle'),title);
 uiText(el('operationInfo'),toolNow?handActive?(onField?'Passe pela próxima fileira':'Entre no campo')+' · '+progress+'/'+(p.seasonArea??p.area):
  'Toque em '+handLabel(t,p)+' · '+progress+'/'+(p.seasonArea??p.area):visitNow?'Toque em '+inspect.textContent+'.':
  stage==='grow'?growTime(farm.secondsLeft(p))+' · Toque em Meu objetivo para escolher uma visita.':
  where+' · Arraste a tela para olhar. Use o analógico para andar.');
}
// O regador alcança as células em volta do jogador.
const canReach=(x,z)=>[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>({x:x+a,z:z+b}));
// Um golpe por célula: ele para, faz um ciclo inteiro da animação, a célula muda no instante do golpe
// e só depois volta a andar. Sem trabalho a fazer na célula não há golpe. Os tempos ficam em HAND_TOOLS.
function startSwing(tool,x,z){
 const near=Math.hypot(x-walk.x,z-walk.z)<.15;
 handSwing={tool,x,z,t:0,done:false,angle:near?walkHeading:Math.atan2(x-walk.x,z-walk.z)};
}
function tickSwing(dt){
 const s=handSwing;if(!s)return;
 // Guardar antes do golpe cancela sem mudar a célula.
 if(!handActive&&!s.done){handSwing=null;return;}
 s.t+=dt;
 if(!s.done&&s.t>=HAND_TOOLS[s.tool].hit){s.done=true;(isSandbox?sandboxStrike:campaignStrike)(s);}
 if(s.t>=HAND_TOOLS[s.tool].time)handSwing=null;
}
// Ferramenta em primeira pessoa: sobe até o instante do golpe e volta ao fim do ciclo.
function useHandTool(rest){
 const s=handSwing;
 if(farmer.root.visible||!s){handTools?.use(farmer.root.visible?null:rest,0);return;}
 const {time,hit}=HAND_TOOLS[s.tool];
 handTools?.use(s.tool,s.tool==='water'?Math.max(0,Math.min(1,s.t*4,(time-s.t)*4)):Math.sin(Math.PI/2*(s.t<hit?s.t/hit:Math.max(0,(time-s.t)/(time-hit)))));
}
const ownWater=(id,x,z)=>canReach(x,z).filter(q=>farm.at(q.x,q.z)?.id===id);
function campaignHand(){
 if(!handActive||handSwing||jumpHeight>0||jumpSpeed>0||campArrival==='house')return;
 const x=Math.round(walk.x),z=Math.round(walk.z),p=farm.at(x,z),j=handTask(p);
 if(!j||p?.id!==starterId)return;
 const cell=world.idx(x,z);
 if(handCell===cell)return;
 handCell=cell;
 if(j==='water'){
  if(!campaign.waterStock()&&!campSites.well)campaign.fillWater();
  if(farm.water(ownWater(p.id,x,z),campaign.waterStock(),true))startSwing(j,x,z);
  else endWater(p.id);
  return;
 }
 const r=farm.work(p.id,j,x,z,0,1,{hand:true,dry:true});
 if(r.changed)startSwing(j,x,z);
 else if(r.needSeeds){handActive=false;save();vehicleQuickNotice(r.reason);}
}
function endWater(id){
 const done=!farm.dryByHand(farm.get(id));
 if(done||!campaign.waterStock()&&campSites.well){
  handActive=false;save();vehicleQuickNotice(done?'Lavoura regada! Vai render mais na colheita.':'Regador vazio. Encha no poço.');
 }
}
function campaignStrike({tool,x,z}){
 const p=farm.at(x,z);if(p?.id!==starterId)return;
 if(tool==='water'){
  const n=farm.water(ownWater(p.id,x,z),campaign.waterStock());
  if(n){campaign.takeWater(n);refresh();}
  endWater(p.id);return;
 }
 const r=farm.work(p.id,tool,x,z,0,1,{hand:true});
 if(!r.changed)return;
 refresh();
 if((tool==='plow'&&!r.plot.cover.includes('0'))||(tool==='seed'&&r.plot.plantedAt!==null)||(tool==='harvest'&&r.plot.plantedAt===null)){
  handActive=false;save();
 }
}
const sandboxHandLabels={plow:'Enxada',seed:'Sementes',harvest:'Foice',...(handVisit?{water:'Regador'}:{})};
function syncSandboxHand(){
 if(!isSandbox||!walk)return;
 el('handChoose').hidden=el('handTool').hidden=false;
 uiText(el('handChoose'),'Ferramenta: '+sandboxHandLabels[sandboxHandMode]);
 uiText(el('handTool'),handActive?'Parar ferramenta':'Usar '+sandboxHandLabels[sandboxHandMode].toLowerCase());
 el('handTool').setAttribute('aria-pressed',String(handActive));
 uiText(el('operationInfo'),handActive?'Caminhe pelo solo para '+({plow:'arar',seed:'semear',harvest:'colher',water:'regar'}[sandboxHandMode])+'.':'Escolha a ferramenta e toque em Usar.');
}
function sandboxHand(){
 if(!isSandbox||!walk||!handActive||handSwing||jumpHeight>0||jumpSpeed>0)return;
 const x=Math.round(walk.x),z=Math.round(walk.z),i=world.idx(x,z);
 if(i<0||handCell===i)return;
 handCell=i;
 if(sandboxHandMode==='water'){if(farm.water(canReach(x,z),Infinity,true))startSwing('water',x,z);return;}
 const out=farm.manualWork(sandboxHandMode,x,z,0,1,{hand:true,dry:true});
 if(out.changed)startSwing(sandboxHandMode,x,z);
 else if(out.reason)uiText(el('operationInfo'),out.reason);
}
function sandboxStrike({tool,x,z}){
 if(tool==='water'){if(farm.water(canReach(x,z)))refresh();return;}
 const out=farm.manualWork(tool,x,z,0,1,{hand:true});
 noteFreeWork(out);
 if(out.changed)refresh();
 else if(out.reason)uiText(el('operationInfo'),out.reason);
}
function chooseSandboxHand(){
 if(!isSandbox||!walk)return;
 showPanel('Ferramentas manuais');
 lines('O trabalho define a forma do campo, sem demarcação.');
 const list=document.createElement('div');list.className='rows';
 for(const [tool,label] of Object.entries(sandboxHandLabels))list.append(button(label,()=>{
  sandboxHandMode=tool;handActive=false;handCell=-1;handSwing=null;handTools?.use(null,0);closePanel();syncSandboxHand();setQuickMenu(true);
 }));
 panelBody.append(list);
}
function toggleHand(){
 if(fishing.active)stopFishing();
 if(walk&&(swimming||footWater(walk.x,walk.z)>.15)){vehicleQuickNotice('Saia da água para usar a ferramenta.');return;}
 if(isSandbox&&walk){handActive=!handActive;handCell=-1;handSwing=null;sandboxHand();syncSandboxHand();setQuickMenu(false);save();return;}
 if(!isCampaign||!walk||campArrival==='house'||el('handTool').hidden)return;
 handActive=!handActive;handCell=-1;handSwing=null;campaignHand();campaignWalkStatus();
}
function campaignSeeds(note=''){
 if(!campNear(campSites.market))return;
 const s=campaign.state(),p=farm.get(starterId),aid=campaign.seedAid(farm,p);
 showPanel('Comprar sementes');
 lines(note||'Um saco tem '+SEED_PACK+' sementes e planta '+SEED_PACK+' células. Saldo: '+trialMoney(s.cash)+'.');
 if(p&&seedNeed(p))lines('Campo '+p.id+' ('+cropName(p).toLowerCase()+'): faltam semear '+seedNeed(p)+' células e você tem '+s.seeds[p.crop]+' sementes.');
 if(aid){
  const b=button('Receber um saco de '+cropName({crop:aid}).toLowerCase()+' da cooperativa',()=>{
   if(campNear(campSites.market)&&!saveLocked&&campaign.seedAid(farm,farm.get(starterId),true)){save();campaignSeeds('A cooperativa cedeu um saco para você recomeçar.');}
  });b.className='helper-primary';panelGroup('Ajuda para recomeçar').append(b);
 }
 for(const [crop,r] of Object.entries(CAMP_CHAINS))if(crop==='wheat'||s.tractor){
  const row=panelGroup(r.crop+' · você tem '+s.seeds[crop]);
  for(const packs of [1,5]){
   const price=packs*SEED_PRICES[crop],b=button((packs===1?'1 saco':packs+' sacos')+' de '+r.crop.toLowerCase()+' · '+trialMoney(price),()=>{
    if(!campNear(campSites.market)||saveLocked)return;
    const paid=campaign.buySeeds(crop,packs);if(paid){save();campaignSeeds('Comprou '+packs*SEED_PACK+' sementes de '+r.crop.toLowerCase()+' por '+trialMoney(paid)+'. Saldo: '+trialMoney(campaign.state().cash)+'.');}
   });b.disabled=s.cash<price;row.append(b);
  }
 }
 panelGroup('Mercado').append(button('Voltar ao mercado',()=>campaignMarket()));
}
function campaignFertilizer(note=''){
 if(!campNear(campSites.market)||!campaign.spreads())return;
 const cash=campaign.state().cash,left=campaign.fertilizerStock();
 showPanel('Comprar adubo');
 lines(note||'Um tambor aduba '+FERTILIZER_PACK+' células. Saldo: '+trialMoney(cash)+'.','Adube metade do campo em crescimento para a planta crescer mais rápido.');
 for(const p of farm.list())if(farm.stage(p)!=='ripe'&&fertilizerNeed(p))lines('Campo '+p.id+' ('+cropName(p).toLowerCase()+'): faltam '+fertilizerNeed(p)+' células.');
 const row=panelGroup('Adubo líquido · você tem para '+left+' células');
 for(const packs of [1,5]){
  const price=packs*FERTILIZER_PRICE,b=button((packs===1?'1 tambor':packs+' tambores')+' · '+trialMoney(price),()=>{
   if(!campNear(campSites.market)||saveLocked)return;
   const paid=campaign.buyFertilizer(packs);if(paid){save();campaignFertilizer('Comprou adubo para '+packs*FERTILIZER_PACK+' células por '+trialMoney(paid)+'. Saldo: '+trialMoney(campaign.state().cash)+'.');}
  });b.disabled=cash<price;row.append(b);
 }
 panelGroup('Mercado').append(button('Voltar ao mercado',()=>campaignMarket()));
}
// O aspersor é pago na hora de posicionar, no mapa, como as outras construções.
function buySprinkler(){
 if(!campNear(campSites.market)||saveLocked)return;
 closePanel();leave();goHome();beginLogisticsBuild('sprinkler');
}
// --- Oficina agrícola, venda de usados e desmonte (Carreira) ---
let shed=null,scrapped=new Set();
function placeWorkshop(){
 const parked=[...walkingVehicles().map(v=>v.pose),...(fabPool?.items.map(i=>i.parked)??[]),...(campAux.old?.fab?.items.map(i=>i.parked)??[]),campWalker].filter(Boolean),old=campSites.workshop;
 const free=(x,z)=>{
  const i=world.idx(x,z);
  return i>=0&&!farm.contains(i)&&!logistics?.exists(i)&&!world.agroSolids.has(i)&&world.land[i]==null&&!world.waterAt(i)&&!world.grid[i]&&!world.protectedCells.has(i)&&!world.publicRoads.buildings[i]&&!world.publicRoads.mask[i]&&
   !env.agricultureBlocked(i,x,z)&&!onAirstrip(airstrip,x,z)&&!verts?.yard(x,z,1)&&!marketView?.yard(x,z,1)&&!(campHome&&Math.hypot(campHome.x-x,campHome.z-z)<7)&&Math.abs(earth.height(x,z))<.02&&
   !(boardView&&Math.hypot(boardView.site.x-x,boardView.site.z-z)<4)&&!(campSites.mill&&Math.hypot(campSites.mill.x-x,campSites.mill.z-z)<2)&&!(campSites.well&&Math.hypot(campSites.well.x-x,campSites.well.z-z)<2)&&
   // Depois de gravada, a oficina não muda de lugar por causa de um veículo parado no pátio.
   (old||!parked.some(p=>Math.hypot(p.x-x,p.z-z)<2.6));
 };
 const site=findWorkshop(world,{home:campHome??campSites.shop,town:campSites.shop},free,old);
 if(!site){delete campSites.workshop;return;}
 campSites.workshop=site;shed=buildWorkshop(scene,site,0);
 {const q=shed.at(...WASH_PAD);washBay=buildWash(scene,{x:q.x,y:0,z:q.z,yaw:shed.yaw});}
 env.refreshAgriculture({x:site.x-11,z:site.z-11,width:23,depth:23});
}
const scrapName={old:'Trator velho e implementos velhos',bicycle:'Bicicleta velha'};
const usedPlace=at=>at==='shed'?{name:'Oficina agrícola',near:(x,z)=>!!shed?.yard(x,z,2.6),open:()=>!!walk&&!!shed?.yard(walk.x,walk.z,.5)}:{name:'Concessionária Verts',near:(x,z)=>!!verts?.yard(x,z,2.6),open:atVerts};
// Cada máquina do jogador: uid, nome, valor, onde está e por que não pode sair agora.
function usedList(){
 const out=[],s=campaign.state();
 for(const v of walkingVehicles()){
  const uid=v.id,kind=kindOf(uid);if(uid.startsWith('trailer')||!v.pose)continue;
  const scrap=Object.hasOwn(USED.scrap,uid),q=uid.includes('#')?spares.get(uid):null,a=campAux[uid];
  const block=saleBlock(q?{id:kind,tool:!!(q.state.tool||q.state.rack),cargo:q.state.cargo??0}:{id:kind,tractor:s.tractor,last:!spares.of(kind).length,
   busy:kind==='truck'?haul.active:kind==='plane'?!planeState?.ground:false,
   tool:kind==='compact'?!!compactRack?.attached:kind==='tractor'?!!largeRack?.attached||earth.mounted:!!a?.fab?.tool,
   cargo:kind==='compact'?compactHaul.cargo:kind==='truck'?haul.cargo:kind==='combine'?farm.get(lastManualCombine?.id)?.tank??0:0});
  out.push({uid,kind,scrap,name:scrap?scrapName[uid]:vehicleName(uid),price:scrap?USED.scrap[uid]:usedPrice(vertsPrice(kind),grime.isClean(uid)),pose:v.pose,block});
 }
 for(const i of fabPool?.items??[])if(i.parked)out.push({uid:i.uid,kind:i.id,item:i,name:implementNames[i.id],price:usedPrice(vertsPrice(i.id)),pose:i.parked,block:''});
 return out;
}
// Tira do mundo a última unidade de um modelo. Recomprar monta tudo de novo.
function retireVehicle(kind){
 if(kind==='truck'){if(!haul.retire())return false;truckMesh?.root.removeFromParent();truckMesh=null;}
 else if(kind==='raptor'){
  raptorDrive?.dispose?.();raptorMesh?.root.removeFromParent();raptorDirt?.mesh.removeFromParent();raptorRouteVisual?.root.removeFromParent();
  raptorDrive=raptorMesh=raptorDirt=raptorRouteVisual=null;raptorNav=null;
 }else if(kind==='plane'){
  const strip=airstrip;planeMesh?.dispose();airstrip=planeMesh=planeState=null;if(strip)env.refreshAgriculture(strip);
 }else if(kind==='combine')clearParkedCombine();
 else if(kind==='tractor'){
  tractor.root.visible=false;tractorPose={...map.spawn,yaw:0};largeTools.root.visible=false;largeYard=null;loaderPad?.removeFromParent();loaderPad=null;
  largeRack=createFarmImplements(world,null,null,tractorPose,false,{hitchOffset:.88,halfWidth:0,solid:id=>looseSolid('big:'+id)});
  tractor.setLoader(false,null);el('earthMenu').hidden=true;
 }else{
  const v=campAux[kind];if(!v)return false;
  v.fab?.dispose();v.visual.dispose?.();v.visual.root.removeFromParent();delete campAux[kind];
 }
 wheelTracks?.lift?.(kind);coasting.delete(kind);return true;
}
function sellUsed(uid,at){
 const place=usedPlace(at),q=usedList().find(v=>v.uid===uid);
 if(!q||saveLocked||!place.open()||q.block||!usedHere(q,at,place))return 0;
 if(q.item)return campaign.sellUsed(q.price,()=>{fabPool.remove(q.item);return true;});
 const spare=uid.includes('#')?spares.get(uid):spares.of(q.kind)[0];
 if(spare)return campaign.sellUsed(q.price,()=>{
  // Com outra unidade guardada, ela assume o lugar da vendida.
  if(!uid.includes('#')&&swapUnit(spare.uid)!==null)return false;
  wheelTracks?.lift?.(spare.uid);coasting.delete(spare.uid);serviceBook.drop(spare.uid);dropGrime(spare.uid);spares.remove(spare);return true;
 });
 const paid=campaign.sellUsed(q.price,()=>retireVehicle(q.kind),q.scrap||q.kind==='compact'?null:q.kind);
 if(paid){serviceBook.drop(uid);dropGrime(uid);}
 if(paid&&q.scrap)scrapped.add(uid);
 return paid;
}
// O avião não roda na estrada: a equipe busca na pista. O que veio com a fazenda só a oficina desmonta.
const usedHere=(q,at,place)=>(!q.scrap||at==='shed'||!shed)&&(q.kind==='plane'||place.near(q.pose.x,q.pose.z));
function usedYard(at,note='',sure=null){
 const place=usedPlace(at);if(!place.open())return;
 campVisit=null;showPanel(place.name);
 const all=usedList(),pick=sure&&all.find(q=>q.uid===sure);
 if(pick){
  const verb=pick.scrap?'Desmontar':'Vender';
  lines(verb+' '+pick.name+' por '+trialMoney(pick.price)+'? '+(pick.scrap?'As peças são vendidas e ele não volta mais.':'Para ter outro, será preciso comprar de novo por '+trialMoney(vertsPrice(pick.kind))+'.'));
  const row=document.createElement('div');row.className='rows';
  const yes=button(verb+' por '+trialMoney(pick.price),()=>{const paid=sellUsed(pick.uid,at);if(paid)save();usedYard(at,paid?pick.name+': '+trialMoney(paid)+' recebidos.':'Não deu para vender agora.');});yes.className='helper-primary';
  row.append(yes,button('Ficar com ele',()=>at==='shed'&&!pick.item&&pick.kind!=='plane'?shedMachine(pick.uid):usedYard(at)));panelBody.append(row);return;
 }
 inventoryRows([['Saldo',trialMoney(campaign.state().cash)],...(upkeep?[['Próxima conta da fazenda',billLine()]]:[])]);
 lines(note||'Estacione aqui no pátio, desça e escolha '+(at==='shed'?'a máquina para lavar, revisar ou vender.':'o que vender. Você recebe '+Math.round(USED.rate*100)+'% do preço de loja, ou '+Math.round((USED.rate+USED.clean)*100)+'% com o veículo limpo, e a máquina sai da conta da fazenda.'));
 const here=all.filter(q=>usedHere(q,at,place)),away=all.filter(q=>!here.includes(q)&&(!q.scrap||at==='shed'||!shed));
 // Na oficina, cada veículo do pátio abre a própria ficha; implementos só se vendem.
 const sheet=q=>at==='shed'&&!q.item&&q.kind!=='plane';
 if(here.some(sheet)){const list=vehicleGroup('No pátio');for(const q of here.filter(sheet))vehicleCard(list,q.name,machineNews(q.uid),()=>shedMachine(q.uid));}
 for(const [title,rows] of [['Vender',here.filter(q=>!q.scrap&&!sheet(q))],['Desmontar',here.filter(q=>q.scrap&&!sheet(q))]]){
  if(!rows.length)continue;const list=vehicleGroup(title);
  for(const q of rows)vehicleCard(list,q.name+' · '+trialMoney(q.price),q.block||(q.kind==='plane'?'A equipe busca na pista.':q.scrap?'Vale pelas peças.':'No pátio, pronto para vender.'),q.block?null:()=>usedYard(at,'',q.uid));
 }
 if(!here.length)lines('Nenhuma máquina sua está no pátio.');
 if(away.length){const list=vehicleGroup('Traga até aqui');for(const q of away)vehicleCard(list,q.name+' · '+trialMoney(q.price),'Está longe. Mostrar no mapa.',()=>{if(walk)leave();closePanel();viewAt(q.pose.x,q.pose.z,9);});}
 if(at==='verts')panelBody.append(button('Voltar ao balcão',()=>campaignShop()));
}
function openWorkshop(){
 if(campaign.state().tractor){usedYard('shed');return;}
 campVisit=null;showPanel('Oficina agrícola');lines('Aqui você lava, faz a revisão, vende e desmonta máquinas. Volte depois de comprar o primeiro trator.');
}

// --- Revisão na oficina: óleo e roda, feitos de perto (Carreira) ---
let serviceBook=createServiceBook(),serviceView=null,servicing=null;
const servicedCount=id=>(serviceBook.left(id)?1:0)+(spares?.of(id).filter(s=>serviceBook.left(s.uid)).length??0);
// Veículos com motor que estão no pátio. Avião não vem até aqui; velhos e implementos não entram na conta.
function serviceList(){
 return usedList().filter(q=>!q.item&&!q.scrap&&q.kind!=='plane'&&shed.yard(q.pose.x,q.pose.z,2.6)).map(q=>{
  const price=vertsPrice(q.kind),left=serviceBook.left(q.uid);
  return {uid:q.uid,kind:q.kind,name:q.name,left,full:machineUpkeep(price),cheap:servicedUpkeep(price,SERVICE.cut),
   why:left>=SERVICE.bills+(grime.isClean(q.uid)?SERVICE.clean:0)?'Revisão em dia por mais '+left+' contas.':q.kind==='truck'&&haul.active?'Pare o serviço dele primeiro.':''};
 });
}
function startService(uid){
 const q=serviceList().find(v=>v.uid===uid);if(!q||q.why||servicing||saveLocked||!walk)return false;
 const spot=shed.at(1.83,.62);serviceView??=buildService(scene,{x:spot.x,y:shed.root.position.y+shed.floor(spot.x,spot.z),z:spot.z,yaw:shed.yaw});
 closePanel();handActive=false;walkingTouch.reset();keys.clear();lookDrag=null;
 servicing={uid,kind:q.kind,name:q.name,cheap:q.cheap,full:q.full,bills:SERVICE.bills+(grime.isClean(uid)?SERVICE.clean:0),step:0,job:null,t:0,from:camera.position.clone(),turn:camera.quaternion.clone(),focus:null,pointer:null,note:'',wait:0,done:false};
 serviceStep(createOilJob());document.body.dataset.service='true';el('serviceCard').hidden=false;el('readNote').hidden=el('boardVehicle').hidden=true;syncService();return true;
}
function serviceStep(job){const s=servicing;s.job=job;s.focus=null;s.note='';s.pointer=null;serviceView.show(job,s.kind);}
function closeService(){
 closeWash();if(!servicing)return;
 servicing=null;serviceView.hide();el('serviceCard').hidden=true;delete document.body.dataset.service;if(walk)applyWalkCamera();
}
const serviceSay={
 open:'',wait:'Espere o óleo velho escorrer todo.',dirty:'Ainda tem óleo velho. Solte o bujão antes de pôr o novo.',leak:'O óleo novo está indo embora. Feche o bujão primeiro.',
 low:'Ainda falta óleo. Segure o galão mais um pouco.',turn:'',loose:'Solte só quando a barra estiver no verde.',already:'Essa já está firme.',crooked:'A roda entortou. Aperte uma porca do outro lado.'};
function serviceGuide(){
 const {job}=servicing;
 if(job.kind==='wheel')return job.left===job.n?'Segure uma porca para apertar. Solte com a barra no verde.':'Aperte as outras sem deixar a roda entortar.';
 if(job.old)return job.open?'O óleo velho está saindo.':'Toque no bujão, embaixo do motor, para soltar o óleo velho.';
 if(job.open)return job.level>SERVICE.band[1]?'Tirando o excesso.':'Toque no bujão para fechar.';
 return job.level>SERVICE.band[1]?'Passou do verde. Toque no bujão para tirar um pouco.':'Segure o galão. Solte com o nível no verde.';
}
function syncService(){
 const s=servicing;if(!s)return;const {job}=s;
 uiText(el('serviceName'),s.done?'Revisão pronta':(s.step+1)+'/2 · '+(job.kind==='oil'?'Troca de óleo':'Aperto da roda'));uiText(el('serviceWho'),s.name);
 uiText(el('serviceText'),s.done?'A conta desta máquina cai de '+trialMoney(s.full)+' para '+trialMoney(s.cheap)+' nas próximas '+s.bills+' contas.':s.note||serviceGuide());
 el('serviceText').dataset.warn=String(!s.done&&!!s.note);
 el('serviceMeter').hidden=s.done;el('serviceMeter').style.setProperty('--level',(job.meter*100).toFixed(1)+'%');el('serviceMeter').dataset.good=String(job.meter>=SERVICE.band[0]&&job.meter<=SERVICE.band[1]);
 uiText(el('serviceCount'),s.done?'':job.kind==='oil'?'Nível':(job.n-job.left)+' de '+job.n);el('serviceMain').hidden=!s.done;el('serviceCard').dataset.done=String(s.done);
}
function serviceEvent(e){
 const s=servicing;if(!s||!e)return;
 if(e==='over')s.note=s.job.kind==='oil'?'':'Passou do ponto e a porca soltou. Aperte de novo, com calma.';
 else if(e==='done'||e==='tight'||e==='pour'||e==='empty'||e==='closed')s.note='';else s.note=serviceSay[e]??'';
 if(s.job.done&&!s.wait)s.wait=.9;
}
function servicePress(id){
 const s=servicing;if(!s||s.done||s.wait||s.t<.6||id==null)return;
 const e=s.job.press(id);if(e==='crooked')serviceView.crooked(id);serviceEvent(e);if(s.job.done)s.wait=.9;syncService();
}
function serviceRelease(){const s=servicing;if(!s)return;s.pointer=s.focus=null;serviceEvent(s.job.release());syncService();}
function tapService(e){
 const s=servicing;if(s.pointer!==null)return;
 const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
 const id=serviceView.pick(pointer,camera,r.width,r.height);if(id==null)return;
 s.pointer=e.pointerId;s.focus=null;renderer.domElement.setPointerCapture?.(e.pointerId);servicePress(id);
}
// Teclado: setas escolhem a peça, E segura.
function serviceKey(e){
 const s=servicing,step={ArrowLeft:1,ArrowUp:1,KeyA:1,ArrowRight:-1,ArrowDown:-1,KeyD:-1}[e.code];
 if(e.code==='Escape')closeService();
 else if(step){if(!s.pointer){const list=s.job.targets.filter(i=>s.job.kind==='oil'||!s.job.tight[i]),at=list.indexOf(s.focus);if(list.length)s.focus=list[(at+step+list.length)%list.length];}}
 else if(['KeyE','Enter','Space'].includes(e.code)){if(!e.repeat){if(s.done)finishService();else{s.focus??=s.job.kind==='oil'?(s.job.old||s.job.open||s.job.level>SERVICE.band[1]?'plug':'jug'):s.job.targets.find(i=>!s.job.tight[i]);servicePress(s.focus);}}}
 else return false;
 e.preventDefault();return true;
}
function finishService(){const uid=servicing?.uid??washing?.uid;closeService();if(walk&&shed?.yard(walk.x,walk.z,.5)&&uid)shedMachine(uid);}
const servicePose=new T.Object3D();
function holdService(dt){
 const s=servicing,box=el('serviceCard').getBoundingClientRect(),W=innerWidth,H=innerHeight;if(!shed){closeService();return;}
 serviceEvent(s.job.tick(Math.min(dt,.1)));
 if(s.wait&&!s.done&&(s.wait-=dt)<=0){
  s.wait=0;
  if(s.step===0){s.step=1;serviceStep(createWheelJob(serviceNuts(s.kind)));}
  else{s.done=true;s.note='';serviceBook.mark(s.uid,grime.isClean(s.uid));save();}
 }
 serviceView.update(dt,s.focus);
 const q=serviceView.frame(camera,W<H?{u0:.02,u1:.98,v0:.03,v1:Math.max(.3,box.top/H-.01)}:{u0:.02,u1:Math.max(.4,box.left/W-.01),v0:.03,v1:.98});
 s.t=Math.min(1,s.t+dt*(quietWeather?60:1.8));const k=s.t*s.t*(3-2*s.t);
 servicePose.matrix.lookAt(q.position,q.target,camera.up);servicePose.quaternion.setFromRotationMatrix(servicePose.matrix);
 camera.position.lerpVectors(s.from,q.position,k);camera.quaternion.slerpQuaternions(s.turn,servicePose.quaternion,k);farmer.root.visible=false;syncService();
}

// --- Sujeira e lavagem dos veículos (Carreira) ---
let grime=createGrime(),washBay=null,washing=null,grimeWait=0,grimeTurn=0;
const grimeSkins=new Map(),grimeLast=new Map();
function grimeRoot(uid){
 if(uid.includes('#'))return spares?.get(uid)?.root;
 return uid==='tractor'?tractor?.root:uid==='compact'?compactMesh?.root:uid==='truck'?truckMesh?.root:uid==='raptor'?raptorMesh?.root:uid==='combine'?drive?.visual?.root??parkedManual?.visual?.root:campAux[uid]?.visual.root;
}
function grimeSkin(uid){
 const root=grimeRoot(uid);if(!root||!renderer.capabilities?.isWebGL2)return null;
 let skin=grimeSkins.get(uid);if(!skin)grimeSkins.set(uid,skin=createGrimeSkin());
 skin.attach(root,!uid.includes('#'));return skin;
}
function dropGrime(uid){grime.drop(uid);grimeLast.delete(uid);grimeSkins.get(uid)?.reset(0);}
function swapSkins(a,b){for(const id of [a,b]){grimeLast.delete(id);grimeSkins.get(id)?.reset(grime.level(id));}}
// Quatro vezes por segundo: quem andou pega barro conforme o chão e a chuva.
function tickGrime(dt){
 if(!isCampaign||saveLocked||campArrival==='cinematic')return;
 if((grimeWait-=dt)<=0){
  grimeWait=.25;const list=walkingVehicles().filter(v=>!v.id.startsWith('trailer')&&v.id!=='plane'),wet=raining&&!snowActive;
  for(const {id,pose} of list){
   const old=grimeLast.get(id),d=old?Math.hypot(pose.x-old.x,pose.z-old.z):0;if(!old||d>.02)grimeLast.set(id,{x:pose.x,z:pose.z});
   if(d>.02&&d<6&&!pose.airborne)grime.drive(id,d,trackGround(pose.x,pose.z).kind,wet,roadMudAt(mudPatches,pose.x,pose.z)?.strength??0);
   if(grimeSkins.has(id)&&washing?.uid!==id)grimeSkins.get(id).set(grime.level(id));
  }
  // Um veículo por vez confere peças novas na lataria.
  const next=list[grimeTurn++%Math.max(1,list.length)];if(next&&washing?.uid!==next.id){const fresh=!grimeSkins.has(next.id),skin=grimeSkin(next.id);if(fresh&&skin)skin.reset(grime.level(next.id));}
 }
 for(const [id,skin] of grimeSkins)if(skin.root?.visible&&grime.level(id)>0||skin.frame)skin.follow();
}
const machineNews=uid=>grimeName(grime.level(uid))+(Object.hasOwn(USED.scrap,uid)?'':serviceBook.left(uid)?' · revisão em dia por '+serviceBook.left(uid)+(serviceBook.left(uid)>1?' contas':' conta'):' · sem revisão');
// Ficha de uma máquina no pátio da oficina: lavar, revisar, vender ou desmontar.
function shedMachine(uid,note=''){
 const q=usedList().find(v=>v.uid===uid);if(!q||!usedPlace('shed').near(q.pose.x,q.pose.z)){usedYard('shed',note);return;}
 const fix=serviceList().find(v=>v.uid===uid),level=grime.level(uid),clean=grime.isClean(uid);
 campVisit=null;showPanel(q.name);if(note)lines(note);
 inventoryRows([['Limpeza',grimeName(level)],...(fix?[['Revisão',fix.left?'Em dia por '+fix.left+(fix.left>1?' contas':' conta'):'Por fazer'],['Parte na conta da fazenda',trialMoney(fix.left?fix.cheap:fix.full)]]:[])]);
 const list=vehicleGroup('O que fazer'),dirty=level>=GRIME.wash,cost=washCost(q),poor=dirty&&cost>campaign.state().cash;
 vehicleCard(list,!dirty?'Lavar':grime.paid(uid)?'Continuar a lavagem · já paga':'Lavar · '+trialMoney(cost),!dirty?'Já está limpo.':poor?'Dinheiro insuficiente.':fix?'Você mesmo lava. Limpo, vale mais na venda e a revisão dura '+SERVICE.clean+' conta a mais.':'Você mesmo tira o barro com a lavadora.',dirty&&!poor?()=>startWash(uid):null);
 if(fix)vehicleCard(list,'Revisar · óleo e roda',fix.why||'A parte dele na conta cai de '+trialMoney(fix.full)+' para '+trialMoney(fix.cheap)+' por '+(SERVICE.bills+(clean?SERVICE.clean:0))+' contas.',fix.why?null:()=>startService(uid));
 vehicleCard(list,(q.scrap?'Desmontar':'Vender')+' · '+trialMoney(q.price),q.block||(q.scrap?'Vale pelas peças e não volta mais.':clean?'Preço de veículo limpo.':'Lavado, sobe para '+trialMoney(usedPrice(vertsPrice(q.kind),true))+'.'),q.block?null:()=>usedYard('shed','',uid));
 const row=document.createElement('div');row.className='rows';row.append(button('Ver as outras máquinas',()=>usedYard('shed')));panelBody.append(row);
}
const washCost=q=>grime.paid(q.uid)?0:washPrice(Object.hasOwn(USED.scrap,q.uid)?0:vertsPrice(q.kind));
function startWash(uid){
 const q=usedList().find(v=>v.uid===uid);if(!q||q.item||washing||servicing||saveLocked||!walk||!washBay||!shed.yard(q.pose.x,q.pose.z,2.6)||grime.level(uid)<GRIME.wash)return false;
 const skin=grimeSkin(uid);if(!skin)return false;
 const cost=washCost(q);if(cost&&!campaign.spendCash(cost)){vehicleQuickNotice('Dinheiro insuficiente para lavar.');return false;}
 grime.pay(uid);save();
 closePanel();handActive=false;walkingTouch.reset();keys.clear();lookDrag=null;
 const mean=skin.dirt.reduce((n,v)=>n+v,0)/skin.dirt.length;if(Math.abs(mean-grime.level(uid))>.1)skin.reset(grime.level(uid));
 const job=createWashJob({occ:skin.occupancy(),dirt:skin.dirt,size:skin.size}),copy=skin.copy();copy.position.set(-skin.min.x-skin.size.x/2,0,-skin.min.z-skin.size.z/2);
 // O veículo lavado aparece na laje; quem já estava em cima dela sai da cena até o fim.
 const hidden=[grimeRoot(uid),...walkingVehicles().filter(v=>v.id!==uid&&washBay.over(v.pose.x,v.pose.z,.9)).map(v=>v.id.startsWith('trailer#')?spares.get(v.id.slice(8))?.cart:grimeRoot(v.id)),...(uid==='compact'||washBay.over(compactHaul?.trailer?.x??1e9,compactHaul?.trailer?.z??1e9,.9)?[compactMesh?.cart]:[])].filter(o=>o?.visible);
 for(const o of hidden)o.visible=false;
 const z=washBay.start(copy,skin.size);skin.frame=copy;skin.wet.fill(0);
 // O jogador começa na quina da frente, de frente para o veículo.
 washing={uid,name:q.name,skin,job,hidden,z,back:{...walk},step:0,pointer:null,key:false,idle:0,done:false,out:0};
 const ex=skin.size.x/2,ez=z+skin.size.z/2,far=innerWidth<innerHeight?1.7:1.05;let at=null;
 for(const [x,q] of [[Math.min(1.25,ex+.5),ez+far],[Math.min(1.25,ex+.5),ez+.6],[0,ez+far],[0,ez+.6],[-.6,ez+.6],[ex+.5,ez-.3],[-ex-.5,ez-.3],[ex+.35,z],[-ex-.35,z]]){at=washBay.world(x,q);if(washClear(at.x,at.z))break;}
 const to=washBay.world(0,z);Object.assign(walk,at,{yaw:Math.atan2(to.x-at.x,-(to.z-at.z)),pitch:-.22});
 document.body.dataset.service='true';document.body.dataset.wash='true';el('serviceCard').hidden=false;el('readNote').hidden=el('boardVehicle').hidden=true;syncWash();return true;
}
function closeWash(){
 const w=washing;if(!w)return;washing=null;
 if(!w.done)grime.set(w.uid,w.job.mean());w.skin.adopt(grime.level(w.uid));w.skin.uniforms.uGrimeGlow.value=0;w.skin.frame=null;w.skin.wet.fill(0);w.skin.upload();
 washBay.stop();for(const o of w.hidden)o.visible=true;if(walk)Object.assign(walk,w.back);
 walkingTouch.reset();keys.clear();delete document.body.dataset.service;delete document.body.dataset.wash;el('serviceCard').hidden=true;save();if(walk)applyWalkCamera();
}
function syncWash(){
 const w=washing;if(!w)return;const part=w.done?1:Math.min(.99,w.job.progress()/WASH.done);
 uiText(el('serviceName'),w.done?'Lavado!':'Lavando');uiText(el('serviceWho'),w.name);
 uiText(el('serviceText'),w.done?'':part>.7?'O barro que sobrou está brilhando.':part<.04?'Segure na tela para lavar.':'');
 el('serviceText').dataset.warn='false';uiText(el('serviceCount'),Math.round(part*100)+'%');
 el('serviceMeter').hidden=false;el('serviceMeter').style.setProperty('--level',(part*100).toFixed(1)+'%');el('serviceMeter').dataset.good='false';el('serviceMain').hidden=!w.done;el('serviceCard').dataset.done=String(w.done);
}
function washLook(dx,dy){walk.yaw+=dx;walk.pitch=Math.max(-1.24,Math.min(1,walk.pitch-dy));}
function washKey(e){
 const w=washing,look={ArrowLeft:[-.06,0],ArrowRight:[.06,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.code];
 if(e.code==='Escape')closeWash();else if(look)washLook(...look);
 else if(['KeyE','Enter','Space'].includes(e.code)){if(w.done){if(!e.repeat)finishService();}else w.key=true;}
 else return false;
 e.preventDefault();return true;
}
// Quem lava anda em volta do veículo, sem sair do posto.
function washClear(x,z){
 const w=washing,q=washBay.local(x,z),s=w.skin.size;
 return Math.abs(q.x)<2.55&&q.z>-1.42&&q.z<Math.max(3.3,w.z+s.z/2+2)&&!shed.blocks(x,z)&&!(Math.abs(q.x)<s.x/2+.20&&Math.abs(q.z-w.z)<s.z/2+.20);
}
const washRay=new T.Raycaster(),washPoint=new T.Vector3(),washFrom=new T.Vector3(),washDir=new T.Vector3(),washInv=new T.Matrix4();
function holdWash(dt,dirs){
 const w=washing,{skin,job}=w;dt=Math.min(dt,.1);
 const {x:a,forward:b}=walkingTouch.state.held?walkingTouch.state:walkKeyAxes(dirs);
 if(a||b){
  const s=Math.sin(walk.yaw),c=Math.cos(walk.yaw),v=dt*2.1,dx=(a*c+b*s)*v,dz=(a*s-b*c)*v,x=walk.x,z=walk.z,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));
  for(let i=0;i<n;i++){if(washClear(walk.x+dx/n,walk.z))walk.x+=dx/n;if(washClear(walk.x,walk.z+dz/n))walk.z+=dz/n;}
  w.step+=Math.hypot(walk.x-x,walk.z-z)*5;
 }
 const eye=(shed.floor(walk.x,walk.z)??0)+.92+Math.sin(w.step*2)*.008,cp=Math.cos(walk.pitch);
 farmer.root.visible=false;camera.position.set(walk.x,eye,walk.z);walkLook.set(walk.x+Math.sin(walk.yaw)*cp,eye+Math.sin(walk.pitch),walk.z-Math.cos(walk.yaw)*cp);camera.lookAt(walkLook);camera.updateMatrixWorld();
 // Mira no meio da tela: primeiro a lataria; se passar direto, o piso ou o ar.
 pointer.set(0,0);washRay.setFromCamera(pointer,camera);const ray=washRay.ray,busy=(w.pointer!==null||w.key)&&!w.done;
 skin.frame.updateWorldMatrix(true,false);washInv.copy(skin.frame.matrixWorld).invert();washFrom.copy(ray.origin).applyMatrix4(washInv).sub(skin.min);washDir.copy(ray.direction).transformDirection(washInv);
 const hit=job.trace(washFrom,washDir,WASH.reach),far=hit?hit.t:Math.min(WASH.reach,ray.direction.y<-.02?(ray.origin.y-washBay.top)/-ray.direction.y:WASH.reach);
 washPoint.copy(ray.origin).addScaledVector(ray.direction,Math.max(.55,far));
 const big=Math.max(.5,Math.min(1.7,skin.size.z/2.4)),radius=Math.min(.44,.20+.09*far)*big;let out=0;
 if(busy&&hit)out=job.spray(hit,radius,dt);
 w.out+=((out>.02?1:0)-w.out)*Math.min(1,dt*8);
 if((w.idle-=dt)<=0){w.idle=.05;job.drain(.05);skin.wet.set(job.wet);skin.upload();}
 const part=job.done?1:job.progress();
 if(!w.done&&part>WASH.done){job.rinse();w.done=true;w.key=false;w.pointer=null;grime.finish(w.uid);save();}
 skin.uniforms.uGrimeTime.value=(last*.001)%600;skin.uniforms.uGrimeGlow.value=!w.done&&part>.65?.30+.25*Math.sin(last*.007):0;
 washBay.update(dt,camera,washPoint,{on:busy,hit:!!hit,dirt:w.out*.7,radius:radius/big*(1+(Math.max(1,big)-1)*.5),part,step:w.step,light:.18+.82*graphics.dim});syncWash();
}

// --- Contas da fazenda (Carreira) ---
let upkeep=null,lastInput=0;
const UPKEEP_MINUTES=Math.round(UPKEEP.period*.4/60);
// Sem ninguém mexendo no jogo por 5 min, a conta para de correr.
for(const e of ['pointerdown','pointermove','keydown'])window.addEventListener(e,()=>{lastInput=last;},{passive:true});
function currentBill(){
 const list=[['compact',FIRST_TRACTOR_PRICE],['combine',FIRST_COMBINE_PRICE],...Object.entries(CAMP_FLEET).map(([id,v])=>[id,v.price]),...Object.entries(IMPLEMENT_SHOP).map(([id,v])=>[id,v.price])];
 return farmBill({machines:list.map(([id,price])=>({name:IMPLEMENT_SHOP[id]?.name??vehicleName(id),price,count:unitsOf(id),serviced:servicedCount(id)})),cut:SERVICE.cut,
  cells:farm.list().reduce((n,p)=>n+p.area,0),sprinklers:[...logistics?.nodes??[]].filter(([,m])=>m.type==='sprinkler').length});
}
function openUpkeep(saved){upkeep=createUpkeep({wallet:{cash:()=>campaign.state().cash,spend:n=>campaign.spendCash(n)},bill:currentBill},saved);}
const billLine=()=>upkeep.debt?trialMoney(upkeep.debt)+' em atraso':trialMoney(currentBill().total)+' em '+minutes(upkeep.seconds());
const debtNews=n=>'Conta em atraso: '+trialMoney(n)+' pagos.'+(upkeep.debt?' Faltam '+trialMoney(upkeep.debt)+'.':' Tudo em dia.');
function sayFarm(text){if(isTruck())sayTruck(text);else if(walk&&!panel.open){vehicleQuickNotice(text);quickNoticeUntil=last+6000;}else announce(text);}
function tickUpkeep(){
 if(!isCampaign||saveLocked||!campaign.state().tractor)return;
 if(!upkeep)openUpkeep();
 if(upkeep.debt&&!panel.open){const n=upkeep.settle();if(n){save();sayFarm(debtNews(n));}}
 if(last-lastInput>300000)return;
 const r=upkeep.tick();
 if(r){
  const due=serviceBook.bill().map(uid=>vehicleName(kindOf(uid)));save();
  sayFarm((r.debt?'Conta da fazenda: '+trialMoney(r.total)+'. Faltaram '+trialMoney(r.debt)+', que saem das próximas vendas.':'Conta da fazenda paga: '+trialMoney(r.paid)+'.')+(due.length?' Revisão vencida: '+due.join(', ')+'.':''));
  if(panel.open&&panel.dataset.bills)farmBills();
 }else if(!upkeep.bills&&upkeep.left===UPKEEP.period-50)sayFarm('Agora a fazenda tem contas: '+trialMoney(currentBill().total)+' a cada '+UPKEEP_MINUTES+' min. Veja em Estoque.');
}
function farmBills(){
 const {rows,total}=currentBill();
 showPanel('Contas da fazenda');panel.dataset.bills='1';
 inventoryRows([['Saldo',trialMoney(campaign.state().cash)],...(upkeep.debt?[['Em atraso',trialMoney(upkeep.debt)]]:[]),['Próxima conta',trialMoney(total)+' em '+minutes(upkeep.seconds())]]);
 lines('A conta sai sozinha do saldo a cada '+UPKEEP_MINUTES+' min de jogo. Se faltar dinheiro, ela espera: você sempre fica com '+trialMoney(UPKEEP.reserve)+' para plantar, e o resto sai das próximas vendas, sem juros.'+(shed?' A revisão na oficina corta pela metade a parte de cada máquina.':''));
 const head=document.createElement('h3');head.className='panel-group';head.textContent='O que entra na conta';panelBody.append(head);
 inventoryRows(rows.map(r=>[r.name,trialMoney(r.cost)]));
 const row=document.createElement('div');row.className='rows';row.append(button('Voltar ao estoque',campaignStock));panelBody.append(row);
}

// --- Mural de encomendas (Carreira) ---
let prices=null,board=null,boardView=null,orderView=null;
const ITEM_NAME={flour:'trigo',cornmeal:'milho',oil:'canola'},minutes=s=>s>=90?Math.ceil(s/60)+' min':Math.max(1,Math.ceil(s))+' s';
// Preço do balcão agora, com a seta de alta ou baixa.
function priceNow(item){
 const moving=prices&&campaign.state().tractor,n=moving?prices.price(item):goodPrice(item),t=moving?prices.trend(item):0;
 return 'R$ '+n.toLocaleString('pt-BR',{maximumFractionDigits:1})+'/un.'+(t>0?' ▲':t<0?' ▼':'');
}
const wantedItem=()=>board?.active().filter(c=>c.kind==='crop').sort((a,b)=>a.left-b.left)[0]?.item??shopOrders?.active?.item;
const fishKg=kg=>kg.toLocaleString('pt-BR')+' kg';
const orderGoods=c=>c.kind==='fish'?'1 '+FISH[c.item].name.toLowerCase()+' de '+fishKg(c.kg)+' ou mais':(c.delivered?c.delivered+'/':'')+c.quantity+' de '+ITEM_NAME[c.item];
// Quanto o jogador pode entregar agora deste pedido.
const orderStock=c=>c.kind==='fish'?(campaign.fishFor(c.item,c.kg)?1:0):Math.min(campaign.available(farm,c.item),c.quantity-(c.delivered??0));
function openOrders(saved){board=createOrderBoard({clock:()=>world.getClock(),price:goodPrice},saved);}
function orderNews(out){return out.done?'Pedido de '+out.card.who+' completo! '+trialMoney(out.paid)+', já com o bônus.'+(out.up?' Confiança: '+board.levelName+'. Os pedidos ficam maiores.':''):out.taken+' entregues a '+out.card.who+': '+trialMoney(out.paid)+'.';}
function deliverOrder(n){
 const c=board?.active().find(c=>c.n===n),have=c?orderStock(c):0;if(!have||saveLocked||c.left<=0)return '';
 let extra=0;
 if(c.kind==='fish')extra=campaign.takeFish(c.item,c.kg);
 else if(!campaign.gather(farm,c.item,have)||!campaign.takeProduct(c.item,have))return '';
 const out=board.deliver(n,have);out.paid+=extra;campaign.receiveBonus(out.paid);save();return orderNews(out);
}
function unloadToBoard(item,n){
 const {left,out}=board?.unload(item,n)??{left:n,out:[]},paid=out.reduce((n,o)=>n+o.paid,0);
 if(paid){campaign.receiveBonus(paid);orderNote=' '+out.map(orderNews).join(' ');}
 return {paid,left};
}
function tickBoard(){
 if(!isCampaign||saveLocked)return;
 if(!board){
  if(!campaign.state().tractor)return;
  openOrders();syncBoard();save();
  const text='Chegaram encomendas no mural ao lado do Mercado Agrícola.';if(walk&&!panel.open)vehicleQuickNotice(text);else announce(text);return;
 }
 const {late}=board.tick();if(late.length||world.getClock()%25===0)syncBoard();
 if(late.length){
  const c=late[0],text='O prazo de '+c.who+' acabou ('+orderGoods(c)+'). Você perdeu 1 ponto de confiança.';
  save();if(isTruck())sayTruck(text);else if(walk&&!panel.open)vehicleQuickNotice(text);else announce(text);
 }
}
// Ao lado da entrada do mercado, na grama. Fica gravado com os outros locais.
function placeOrderBoard(){
 const at=marketView?{x:Math.round(marketView.root.position.x),z:Math.round(marketView.root.position.z)}:{x:campSites.market.x,z:campSites.market.z-3};
 const cars=walkingVehicles().map(v=>v.pose).filter(Boolean);
 const free=(x,z)=>{
  if(cars.some(q=>Math.hypot(q.x-x,q.z-z)<3.4)||campWalker&&Math.hypot(campWalker.x-x,campWalker.z-z)<1.3)return false;
  for(let b=-1;b<=2;b++)for(let a=-1;a<=1;a++){
   const i=world.idx(x+a,z+b);
   if(i<0||farm.contains(i)||logistics?.exists(i)||world.agroSolids.has(i)||world.land[i]!=null||world.waterAt(i)||world.publicRoads.buildings[i]||env.agricultureBlocked(i,x+a,z+b)||
    Math.abs(earth.height(x+a,z+b)-earth.height(x,z))>.08||b<1&&(world.publicRoads.mask[i]||marketView?.yard(x+a,z+b,.35)||verts?.yard(x+a,z+b,.35))||b>0&&!pedestrianClear(x+a,z+b))return false;
  }
  return true;
 };
 // Depois de gravado, o mural não muda de lugar por causa de um veículo parado perto.
 const old=campSites.board,kept=()=>[-1,0,1].every(a=>{const i=world.idx(old.x+a,old.z);return i>=0&&!farm.contains(i)&&!logistics?.exists(i)&&!world.agroSolids.has(i);});
 let best=Number.isInteger(old?.x)&&Number.isInteger(old?.z)&&kept()?old:null;
 if(!best){
  const want={x:at.x+5,z:at.z+5};let score=Infinity;
  for(let z=at.z+2;z<=at.z+14;z++)for(let x=at.x-10;x<=at.x+12;x++){const d=Math.hypot(x-want.x,z-want.z);if(d<score&&free(x,z)){score=d;best={x,z};}}
 }
 if(!best){delete campSites.board;return;}
 campSites.board={x:best.x,z:best.z};
 boardView=buildOrderBoard(scene,campSites.board,earth.height(best.x,best.z));
 for(const a of [-1,0,1])world.agroSolids.add(world.idx(best.x+a,best.z));
 env.refreshAgriculture({x:best.x-5,z:best.z-4,width:11,depth:14});syncBoard();
}
// ---- Postes antigos na beira da mata: cada toque faz uma parte do conserto. Sem custo, prêmio nem aviso.
let posts=null,postView=null;
function placePosts(old){
 if(isCoop||!isCampaign)return;
 const bare=(x,z)=>{const i=world.idx(x,z);return i>=0&&!farm.contains(i)&&!logistics?.exists(i)&&!world.agroSolids.has(i)&&!world.publicRoads.mask[i]&&!world.waterAt(i);};
 const cars=walkingVehicles().map(v=>v.pose).filter(Boolean);
 const free=(x,z)=>{
  if(cars.some(q=>Math.hypot(q.x-x,q.z-z)<3.4)||campWalker&&Math.hypot(campWalker.x-x,campWalker.z-z)<2||campHome&&Math.hypot(campHome.x-x,campHome.z-z)<9)return false;
  for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){
   const i=world.idx(x+a,z+b);if(!bare(x+a,z+b)||world.land[i]!=null||world.publicRoads.buildings[i]||env.agricultureBlocked(i,x+a,z+b)||verts?.yard(x+a,z+b,1)||shed?.yard(x+a,z+b,1)||marketView?.yard(x+a,z+b,1)||Math.abs(earth.height(x+a,z+b)-earth.height(x,z))>.10)return false;
  }
  return true;
 };
 posts=createPosts(old,{free,kept:bare});
 postView=createPostView(scene,(x,z)=>earth.height(x,z));
 for(const p of posts.list){world.agroSolids.add(world.idx(p.x,p.z));postView.add(p);env.refreshAgriculture({x:p.x-3,z:p.z-3,width:7,depth:7});}
}
function workPost(p){if(!p||postView.busy(p)||!posts.work(p))return false;postLook=p;if(!saveLocked)save();return true;}
// Durante o conserto o fazendeiro olha o poste e a câmera abre para o lado, para o corpo não tapar.
let postLook=null,postZoom=0,postWait=0;
const turnTo=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
function drawPosts(dt,night){
 if(!postView)return;postView.update(dt,night,camera);
 const p=postLook;postZoom+=((p?1:0)-postZoom)*(1-Math.exp(-dt*3));if(!p)return;
 postWait=postView.busy(p)?1.6:postWait-dt;
 if(!walk||postWait<=0||lookDrag||Math.hypot(walk.x-p.x,walk.z-p.z)>POST.reach+.3){postLook=null;return;}
 const a=Math.atan2(p.x-walk.x,-(p.z-walk.z)),k=1-Math.exp(-dt*3.2),arm=postView.arm(p);
 // O lado é escolhido para a travessa apontar para fora do corpo.
 walk.yaw=turnTo(walk.yaw,a+(thirdPerson?(arm.x*Math.cos(a)+arm.z*Math.sin(a)<0?1:-1)*(camera.aspect<1?.42:.80):0),k);walk.pitch+=((thirdPerson?-.06:-.22)-walk.pitch)*k;
}
// Clareira: nenhuma árvore entre o mural e quem chega pela estrada.
function boardGlade(x,z){const b=boardView?.site;return !!b&&x>=b.x-3&&x<=b.x+3&&z>=b.z-2&&z<=b.z+7;}
// Em cima, o que está à espera; embaixo, o que o jogador aceitou e a confiança.
function boardCards(){
 if(!board)return Array(BOARD_PAPERS).fill(null);
 const mine=board.active();return [...board.cards(),...Array.from({length:BOARD.active},(_,i)=>mine[i]?{...mine[i],mine:true}:null)];
}
function syncBoard(){
 if(!boardView)return;
 const cards=boardCards(),papers=cards.slice(0,BOARD_PAPERS-1).map((c,i)=>!c?{id:null,kind:'blank'}:{
  id:c.n+(c.mine?'m':''),kind:c.mine?'mine':'offer',icon:c.kind==='fish'?'fish':c.item,big:c.kind==='fish'?fishKg(c.kg)+' +':c.mine&&c.delivered?c.delivered+'/'+c.quantity:String(c.quantity),
  small:c.mine?(c.seconds>=90?minutes(c.seconds):'1 min'):'+ '+trialMoney(c.bonus),rush:c.rush,ready:orderStock(c)>=c.quantity-(c.delivered??0)});
 papers.push(board?{id:'trust',kind:'trust',level:board.level,big:board.levelName,small:board.toNext?'Faltam '+board.toNext:'Nível máximo'}:{id:'soon',kind:'note',lines:['Compre o','trator pequeno'],big:'Em breve',small:'pedidos aqui'});
 boardView.set(papers,orderView?orderView.at:-1);
}
function openBoard(){
 if(orderView||!boardView||!walk)return;
 const cards=boardCards(),at=Math.max(0,cards.findIndex(c=>c?.mine&&orderStock(c)),cards.some(c=>c?.mine&&orderStock(c))?0:cards.findIndex(Boolean));
 orderView={at:board?at:BOARD_PAPERS-1,t:0,from:camera.position.clone(),turn:camera.quaternion.clone(),note:'',sure:false};
 handActive=false;walkingTouch.reset();keys.clear();lookDrag=null;if(campVisit==='board')campVisit=null;
 document.body.dataset.orderBoard='true';el('orderCard').hidden=false;el('readNote').hidden=el('boardVehicle').hidden=true;syncOrderCard();
}
function closeBoard(){
 if(!orderView)return;
 orderView=null;el('orderCard').hidden=true;delete document.body.dataset.orderBoard;syncBoard();
 if(walk)applyWalkCamera();
}
const boardPose=new T.Object3D();let boardSync=0;
function holdBoard(dt,dirs){
 const pad=walkingTouch.state.held?walkingTouch.state:walkKeyAxes(dirs);
 if(Math.hypot(pad.x,pad.forward)>.35||!boardView){closeBoard();return;}
 const o=orderView,box=el('orderCard').getBoundingClientRect(),W=innerWidth,H=innerHeight,tall=W<H;
 const q=boardView.frame(camera,tall?{u0:.03,u1:.97,v0:.05,v1:Math.max(.3,box.top/H-.02)}:{u0:.02,u1:Math.max(.4,box.left/W-.015),v0:.04,v1:.97});
 o.t=Math.min(1,o.t+dt*(quietWeather?60:2.6));const k=o.t*o.t*(3-2*o.t);
 boardPose.position.copy(q.position);boardPose.up.copy(camera.up);boardPose.matrix.lookAt(q.position,q.target,camera.up);boardPose.quaternion.setFromRotationMatrix(boardPose.matrix);
 camera.position.lerpVectors(o.from,q.position,k);camera.quaternion.slerpQuaternions(o.turn,boardPose.quaternion,k);farmer.root.visible=false;
 boardSync-=dt;if(boardSync<=0){boardSync=.5;syncOrderCard();}
}
function stepBoard(d){
 if(!orderView)return;const cards=boardCards();let at=orderView.at;
 do at=(at+d+BOARD_PAPERS)%BOARD_PAPERS;while(at!==BOARD_PAPERS-1&&!cards[at]);
 pickOrder(at);
}
function pickOrder(at){if(!orderView||at<0)return;orderView.at=at;orderView.note='';orderView.sure=false;syncOrderCard();}
function tapBoard(e){
 const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
 const at=boardView.pick(pointer,camera);if(at===BOARD_PAPERS-1||boardCards()[at])pickOrder(at);
}
function boardKey(e){
 const step={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[e.code];
 if(e.code==='Escape')closeBoard();else if(step)stepBoard(step);else if((e.code==='KeyE'||e.code==='Enter')&&!e.repeat&&!el('orderMain').hidden&&!el('orderMain').disabled)boardAction();else return false;
 e.preventDefault();return true;
}
const shownOrder=()=>orderView&&board?boardCards()[orderView.at]??null:null;
function syncOrderCard(){
 if(!orderView)return;
 syncBoard();
 const c=shownOrder(),main=el('orderMain'),drop=el('orderDrop'),set=(who,what,pay,time,why)=>{uiText(el('orderWho'),who);uiText(el('orderWhat'),what);uiText(el('orderPay'),pay);uiText(el('orderTime'),time);uiText(el('orderWhy'),orderView.note||why);};
 main.hidden=!c;drop.hidden=!c?.mine;
 if(!board){set('Mural de encomendas','Ainda não há pedidos.','','','Compre o trator pequeno na Concessionária Verts e os pedidos começam a chegar.');return;}
 if(!c){
  if(orderView.at===BOARD_PAPERS-1)set('Confiança: '+board.levelName,board.done+(board.done===1?' pedido completo':' pedidos completos'),board.toNext?'Faltam '+board.toNext+' pontos para '+BOARD.names[board.level+1]:'Nível máximo','','Cada pedido completo vale 1 ponto, e os urgentes valem 2. Perder o prazo ou desistir tira 1. Mais confiança traz pedidos maiores e bônus melhores.');
  else set('Espaço livre','Outro pedido chega em alguns minutos.','','','');
  return;
 }
 const have=orderStock(c),full=board.active().length>=BOARD.active,load=c.kind==='fish'?'Valor do peixe':trialMoney(c.quantity*c.unit)+' pela carga';
 const stock=c.kind==='fish'?(have?'Você tem um no cesto.':'Nenhum deste tamanho no cesto.'):'Você tem '+campaign.available(farm,c.item)+' no saco.';
 set(c.who+(c.rush?' · URGENTE':''),c.kind==='fish'?orderGoods(c):c.quantity+' de '+ITEM_NAME[c.item],load+' + '+trialMoney(c.bonus)+' de bônus',
  c.mine?(c.kind==='fish'?'':'Entregue: '+c.delivered+' de '+c.quantity+' · ')+'Faltam '+minutes(c.seconds):'Prazo: '+minutes(c.ticks*.4)+' depois de aceitar',(c.mine?'':'“'+c.why+'” ')+stock);
 uiText(main,c.mine?(have?c.kind==='fish'?'Entregar peixe':'Entregar '+have:'Nada para entregar'):full?'Você já tem '+BOARD.active+' pedidos':'Aceitar pedido');
 main.disabled=saveLocked||(c.mine?!have:full);uiText(drop,orderView.sure?'Confirmar: −1 de confiança':'Desistir');drop.disabled=saveLocked;
}
function boardAction(){
 const c=shownOrder();if(!c||saveLocked)return;
 if(c.mine){const note=deliverOrder(c.n);if(!note)return;const at=boardCards().findIndex(q=>q?.mine&&q.n===c.n);orderView.at=at<0?BOARD_PAPERS-1:at;orderView.note=note;}
 else if(board.accept(c.n)){orderView.at=boardCards().findIndex(q=>q?.mine&&q.n===c.n);orderView.note='Pedido aceito. Entregue aqui, no balcão do Mercado ou com o caminhão, aos poucos se quiser.';save();}
 orderView.sure=false;syncOrderCard();
}
function dropOrder(){
 const c=shownOrder();if(!c?.mine||saveLocked)return;
 if(!orderView.sure){orderView.sure=true;syncOrderCard();return;}
 board.drop(c.n);orderView.sure=false;orderView.at=BOARD_PAPERS-1;orderView.note='Você desistiu do pedido de '+c.who+'.';save();syncOrderCard();
}
function campaignMarket(note=''){
 if(!campNear(campSites.market))return;
 if(campGuide.done||campVisit==='shop')campVisit=null;
 if(upkeep?.debt&&!saveLocked){const n=upkeep.settle();if(n){save();note+=(note?' ':'')+debtNews(n);}}
 showPanel('Mercado Agrícola');
 const s=campaign.state(),have=item=>campaign.available(farm,item);
 inventoryRows([['Saldo',trialMoney(s.cash)],...(upkeep?.debt?[['Conta em atraso',trialMoney(upkeep.debt)]]:[]),...Object.values(CAMP_CHAINS).filter(r=>r.item==='flour'||have(r.item)).map(r=>[r.crop+' para vender',have(r.item)]),...campaign.basket().rows.map(q=>[q.name+' no cesto',q.n+' · '+trialMoney(q.value)]),...(s.tractor?Object.values(CAMP_CHAINS).map(r=>['Preço hoje · '+r.crop.toLowerCase(),priceNow(r.item)]):[['Trator pequeno',trialMoney(FIRST_TRACTOR_PRICE)]])]);
 lines(note||(s.tractor?'A cooperativa compra trigo, milho e canola neste balcão. Vender muito do mesmo grão baixa o preço dele; com o tempo ele volta.':'A cooperativa compra o trigo que você traz até aqui. Use o dinheiro para comprar seu primeiro trator na concessionária.'));
 const row=document.createElement('div');row.className='rows';
 const heading=text=>{const p=document.createElement('p');p.textContent=text;row.append(p);};
 if(s.sold&&!s.tractor&&s.order==='available'){
  // A encomenda é opcional: depois de vista, o objetivo segue sem ela.
  if(!campGuide.offerSeen){campGuide.offerSeen=true;save();}
  lines('Encomenda da cooperativa: '+FIRST_ORDER_FLOUR+' de trigo por '+trialMoney(FIRST_ORDER_FLOUR*FLOUR_UNIT_PRICE)+' + '+trialMoney(FIRST_ORDER_BONUS)+' de bônus. A venda comum continua disponível.');
  const accept=button('Aceitar encomenda',()=>{
   if(campNear(campSites.market)&&campaign.acceptOrder()){save();campaignMarket('Encomenda aceita. Traga '+FIRST_ORDER_FLOUR+' de trigo no saco.');}
  });
  accept.className='helper-primary';row.append(accept);
 }
 if(s.order==='active'){
  const ready=have('flour')>=FIRST_ORDER_FLOUR;
  const deliver=button(ready?'Entregar encomenda · '+trialMoney(FIRST_ORDER_FLOUR*FLOUR_UNIT_PRICE+FIRST_ORDER_BONUS):
   'Encomenda · '+have('flour')+'/'+FIRST_ORDER_FLOUR+' de trigo',()=>{
   if(!campNear(campSites.market))return;
   campaign.gather(farm,'flour',FIRST_ORDER_FLOUR);const earned=campaign.deliverOrder();
   if(earned){save();campaignMarket('Encomenda entregue: '+trialMoney(earned)+', já com o bônus.');}
  });
  deliver.disabled=!ready;deliver.className='helper-primary';row.append(deliver);
 }
 const sell=button((s.order==='active'?'Vender avulso · ':'Vender trigo · ')+trialMoney(campaign.worth('flour',have('flour'))),()=>{
  if(!campNear(campSites.market))return;
  const first=!campaign.state().sold;campaign.gather(farm,'flour');const earned=campaign.sell();
  if(earned){save();campaignMarket('Venda concluída: '+trialMoney(earned)+'.'+(first&&!campGuide.done?' Tutorial completo: você fez as 5 etapas da safra. Agora repita do seu jeito e junte '+trialMoney(FIRST_TRACTOR_PRICE)+' para o trator.':''));}
 });
 sell.className=s.order==='available'&&s.sold?'':'helper-primary';if(have('flour'))row.append(sell);
 for(const kind of ['corn','canola']){
  const recipe=CAMP_CHAINS[kind],n=have(recipe.item);
  const b=button('Vender '+recipe.crop.toLowerCase()+' · '+trialMoney(campaign.worth(recipe.item,n)),()=>{
   if(!campNear(campSites.market))return;
   campaign.gather(farm,recipe.item);const paid=campaign.sellProduct(recipe.item);
   if(paid){save();campaignMarket(recipe.crop+': '+trialMoney(paid)+'.');}
  });
  if(n)row.append(b);
 }
 const fish=campaign.basket();
 if(fish.count){
  const b=button('Vender '+(fish.count>1?fish.count+' peixes':'1 peixe')+' · '+trialMoney(fish.value),()=>{
   if(!campNear(campSites.market))return;
   const paid=campaign.sellFish();if(paid){save();campaignMarket('Peixes vendidos: '+trialMoney(paid)+'.');}
  });
  row.append(b);
 }
 const buySeeds=button('Comprar sementes',()=>campaignSeeds());
 if(campaignLesson(farm,farm.get(starterId),s)==='seeds'){buySeeds.className='helper-primary';row.prepend(buySeeds);}else row.append(buySeeds);
 if(s.sold)row.append(button('Comprar aspersor · '+trialMoney(BUILD_COST.sprinkler),buySprinkler));
 if(campaign.spreads())row.append(button('Comprar adubo',()=>campaignFertilizer()));
 if(s.tractor){
  if(!fish.count&&!['flour','cornmeal','oil'].some(have))heading('Nada no saco para vender agora.');
  if(shopOrders.active)row.append(button('Pedido do caminhão · '+orderLine(),()=>showShopOrders()));
  const ready=[];
  for(const c of board?.active()??[]){
   const n=orderStock(c),b=button((n?'Entregar ':'')+c.who+' · '+(n&&c.kind==='crop'?n+' de ':'')+orderGoods(c)+' · '+(n>=c.quantity-c.delivered?'bônus '+trialMoney(c.bonus):'faltam '+minutes(c.seconds)),()=>{
    if(campNear(campSites.market))campaignMarket(deliverOrder(c.n)||'Nada para entregar.');
   });b.disabled=!n;if(n)b.className='helper-primary';ready.push(b);
  }
  if(ready.length){row.prepend(...ready);}
  if(boardView)row.append(button('Ir até o mural de encomendas',()=>campaignVisit('board')));
  // Missões antigas: quem já tinha aceitado ainda pode entregar.
  for(const o of CAREER_ORDERS){
   const state=s.contracts?.[o.id],n=have(o.item);if(state!=='active')continue;
   const label='Entregar '+o.name+' · '+Math.min(n,o.quantity)+'/'+o.quantity;
   const b=button(label,()=>{
    if(!campNear(campSites.market)||saveLocked)return;
    campaign.gather(farm,o.item,o.quantity);const paid=campaign.deliverContract(o.id);if(paid){save();campaignMarket('Missão concluída! Recebeu '+trialMoney(paid)+'.');}
   });b.disabled=n<o.quantity;
   // Entrega pronta vem antes da venda avulsa, que não paga o bônus.
   if(!b.disabled){b.className='helper-primary';row.prepend(b);}else row.append(b);
  }
 }
 panelBody.append(row);
}
const atVerts=()=>campNear(campSites.shop)||!!walk&&verts?.yard(walk.x,walk.z);
// --- Compra no pátio: o veículo exposto é o próprio veículo vendido ---
const vertsOwned=id=>id==='compact'||id==='trailer'?campaign.state().tractor:id==='combine'?campaign.state().combine:campOwned(id);
const vertsPrice=id=>IMPLEMENT_SHOP[id]?.price??CAMP_FLEET[id]?.price??(id==='combine'?FIRST_COMBINE_PRICE:FIRST_TRACTOR_PRICE);
function vertsWhyNot(id){
 const s=campaign.state(),price=vertsPrice(id);
 return saveLocked?'Esta partida está só para leitura.':verts?.sold.has(id)?'Tire da vaga o que você comprou para liberar outro.':id!=='compact'&&!s.tractor?'Compre o trator pequeno primeiro.':s.cash<price?'Faltam '+trialMoney(price-s.cash)+'.':
  id==='combine'&&!farm.get(starterId)?'Demarque um campo primeiro.':'';
}
function buyOnLot(id){
 if(id==='trailer')id='compact';
 const pose=verts?.bayPose(id);if(!pose||vertsWhyNot(id)||!atVerts())return false;
 if(IMPLEMENT_SHOP[id])return buyImplement(id,pose);
 const ids=id==='compact'?['compact','trailer']:[id];setDelivered=false;
 if(vertsOwned(id)){
  // Mais uma unidade do mesmo modelo: fica parada na vaga até o jogador entrar nela.
  if(!campaign.buyMore(vertsPrice(id),()=>{ids.forEach(verts.sell);spares.add(id,pose,id==='compact'?{trailer:parkedTrailerBehind(pose),attached:true}:{});return true;}))return false;
  save();return true;
 }
 // A vaga precisa estar livre do modelo de exposição antes de receber o veículo de verdade.
 ids.forEach(verts.sell);
 const ok=id==='compact'?campaign.buy(()=>!!compactHaul.place(pose)):id==='combine'?campaign.buyCombine(()=>placeCampaignCombine(farm.get(starterId),null,pose)):
  campaign.buyVehicle(id,()=>prepareCampaignVehicle(id,null,pose));
 if(!ok){ids.forEach(verts.unsell);return false;}
 if(id==='compact'){compactMesh??=createCompactRig(scene);campToolsVisible(true);drawCompact(.04);}
 if(id==='combine')setGuide(false);
 if(id==='truck')showLoadSpot();
 save();return true;
}
// Implemento avulso: fica onde estava exposto, com o engate virado para o pátio.
function buyImplement(id,pin){
 const item=fabPool?.add(id,nextImplementId(fabPool));if(!item)return false;
 if(!campaign.buyMore(vertsPrice(id),()=>{verts.sell(id);fabPool.park(item,pin);return true;})){fabPool.remove(item);return false;}
 if(id==='fertilizer')campaign.gotSprayer();
 save();return true;
}
// A vaga da exposição volta a ter um modelo à venda quando o comprado sai dela e o jogador se afasta.
let setDelivered=false,restockNext=0;
const bayRect=id=>{const b=vertsExhibits.find(e=>e[0]===id);return b&&verts?{x:verts.site.x+b[1],z:verts.site.z+b[2],w:b[4]/2,d:b[5]/2}:null;};
function bayBusy(id,person=null){
 const q=bayRect(id);if(!q)return true;
 if(person&&Math.hypot(Math.max(0,Math.abs(person.x-q.x)-q.w),Math.max(0,Math.abs(person.z-q.z)-q.d))<3.2)return true;
 // Só confere ponto a ponto quando há alguma máquina por perto.
 const near=p=>p&&Math.abs(p.x-q.x)<q.w+5&&Math.abs(p.z-q.z)<q.d+5,bodies=walkingVehicles().filter(v=>near(v.pose));
 const loose=near(compactHaul?.trailer)||fabPool?.items.some(i=>near(i.parked??i.holder?.pose))||[compactRack,largeRack].some(k=>k?.ids.some(t=>near(k.getPos(t))));
 if(!bodies.length&&!loose)return false;
 for(let x=-q.w-.3;x<=q.w+.31;x+=.3)for(let z=-q.d-.3;z<=q.d+.31;z+=.3){
  const a=q.x+x,b=q.z+z;
  if(bodies.some(v=>vehicleCovers(v.id,v.pose,a,b,.15))||loose&&(fabContains(a,b,.15)||trailerOccupies(compactHaul?.trailer,a,b,.15)||compactRack?.ownOccupies(a,b)||largeRack?.ownOccupies(a,b)))return true;
 }
 return false;
}
function restockVerts(now=false){
 if(!isCampaign||!verts?.sold.size||!now&&last<restockNext)return;
 restockNext=last+700;
 const person=walk??(now?campWalker:mapPlayer());
 for(const id of [...verts.sold]){
  if(id==='trailer'||bayBusy(id,person)||id==='compact'&&bayBusy('trailer',person))continue;
  verts.unsell(id);if(id==='compact')verts.unsell('trailer');
 }
}
const unitsOf=id=>IMPLEMENT_SHOP[id]?fabPool?.items.filter(i=>i.id===id).length??0:(vertsOwned(id)?1:0)+(spares?.of(id).length??0);
const upkeepNote=id=>' Custo na conta da fazenda: '+trialMoney(machineUpkeep(vertsPrice(id)))+' a cada '+UPKEEP_MINUTES+' min.';
const unitsNote=id=>{const n=unitsOf(id);return n?'Você já tem '+n+'. ':'';};
const soldNote=id=>IMPLEMENT_SHOP[id]?'Comprado! Entre em um trator médio ou grande, levante o engate e dê ré até o pino.':'Comprado! Entre na própria vaga e leve para a fazenda.'+
 (unitsOf(id)>1?'':id==='compact'?' Milho e canola liberados.':id==='combine'?' Use Cereais para trigo e canola ou M8 para milho.':id==='tractor'||setDelivered?' Os implementos esperam do lado de fora do portão.':fabTractor(id)?' Ele usa os implementos que você já tem.':'');
// Cartão que aparece sozinho ao chegar perto de um veículo ou implemento à venda.
let offerId=null,offerDismissed=null;
function syncVertsOffer(){
 let id=isCampaign&&mode==='walk'&&walk&&verts?.yard(walk.x,walk.z)&&!panel.open&&document.body.dataset.menuOpen!=='true'&&!campWalkVehicle()?verts.nearest(walk.x,walk.z,1.5):null;
 if(id==='trailer')id='compact';
 if(!id)offerDismissed=null;
 else if(offerDismissed&&offerDismissed!==id)offerDismissed=null;
 if(id&&id===offerDismissed)id=null;
 const box=el('vertsOffer');box.hidden=!id;
 if(id)document.body.dataset.vertsOffer=id;else if(document.body.dataset.vertsOffer)delete document.body.dataset.vertsOffer;
 if(id){
  const why=vertsWhyNot(id),price=trialMoney(vertsPrice(id)),buy=el('vertsBuy');
  uiText(el('vertsName'),implementNames[id]??vehicleName(id));uiText(el('vertsPrice'),price);
  uiText(el('vertsHelp'),unitsNote(id)+(IMPLEMENT_SHOP[id]?.help??CAMP_FLEET[id]?.help??(id==='compact'?'Vem com a carretinha engatada. Libera milho e canola.':'Colhe trigo, canola e milho, com as duas plataformas.'))+upkeepNote(id));
  uiText(el('vertsWhy'),why||'Seu saldo: '+trialMoney(campaign.state().cash));
  buy.disabled=!!why;buy.hidden=!!why;
 }
 offerId=id;
}
function buyOffer(){
 const id=offerId;if(!id)return;
 const ok=buyOnLot(id);syncVertsOffer();campaignWalkStatus();
 vehicleQuickNotice(ok?soldNote(id):'Não deu para entregar agora. Nada foi cobrado.');
 if(ok)quickNoticeUntil=last+5500;
}
function campaignShop(note=''){
 if(!atVerts())return;
 campVisit=null;
 showPanel('Concessionária Verts');
 const s=campaign.state(),row=document.createElement('div');row.className='rows';
 inventoryRows([['Saldo',trialMoney(s.cash)],['Trator pequeno',s.tractor?'Comprado':trialMoney(FIRST_TRACTOR_PRICE)]]);
 lines(note||(verts?'Chegue perto de um veículo ou implemento do pátio para ver o preço e comprar, quantos quiser. Ele fica na própria vaga: é só levar para a fazenda.':'Compre veículos com o dinheiro das suas vendas. Cada veículo será entregue no mapa, não no inventário.'));
 if(!s.tractor){
  const buy=button(s.cash>=FIRST_TRACTOR_PRICE?'Comprar trator · '+trialMoney(FIRST_TRACTOR_PRICE):'Faltam '+trialMoney(FIRST_TRACTOR_PRICE-s.cash),()=>{
   if(!atVerts())return;
   if(verts){campaignShop(buyOnLot('compact')?soldNote('compact'):'Não há uma vaga livre para entregar o trator.');return;}
   const ok=campaign.buy(()=>!!compactHaul.ensure(null,campSites.shop,campTractorSpace));
   if(ok){
    compactMesh??=createCompactRig(scene);campToolsVisible(true);drawCompact(.04);save();
   }
   campaignShop(ok?'Seu trator está estacionado aqui perto. Aproxime-se dele e toque em Entrar. Milho e canola liberados: escolha a cultura antes de semear.':'Não há uma vaga livre para entregar o trator.');
  });
  buy.disabled=s.cash<FIRST_TRACTOR_PRICE;row.append(buy);
 }
 const combineBuy=button(s.combine?'Colheitadeira SET7 comprada':'Comprar colheitadeira SET7 · '+trialMoney(FIRST_COMBINE_PRICE),()=>{
  if(!atVerts())return;
  if(verts){campaignShop(buyOnLot('combine')?'Guia concluído: a fazenda é sua! '+soldNote('combine'):'Não há um local livre para entregar a colheitadeira.');return;}
  const bought=campaign.buyCombine(()=>!!farm.get(starterId)&&placeCampaignCombine(farm.get(starterId)));
  if(bought)setGuide(false);
  campaignShop(bought?'Guia concluído: a fazenda é sua! A colheitadeira está perto do campo. Use Cereais para trigo e canola ou M8 para milho.':'Não há um local livre para entregar a colheitadeira.');
 });
 combineBuy.disabled=!s.tractor||s.combine||s.cash<FIRST_COMBINE_PRICE||!farm.get(starterId);
 if(!s.tractor)lines('Colheitadeira: disponível depois do trator pequeno.');
 else if(!s.combine&&s.cash<FIRST_COMBINE_PRICE)lines('Pra colheitadeira, faltam '+trialMoney(FIRST_COMBINE_PRICE-s.cash)+'. Continue vendendo sua produção.');
 row.append(combineBuy,...(s.tractor?[button('Vender usado',()=>usedYard('verts'))]:[]),button(fabPool?'Catálogo de veículos e implementos':'Catálogo de veículos',()=>campaignCatalog()));
 panelBody.append(row);
}
const PARK_SPOT=[[0,0],[-.69,-1],[.69,-1],[-.69,1],[.69,1]];
// O BRASA X6 tem mais de quatro células de comprimento: confira o corpo inteiro.
const Q4_SPOT=[-1.65,-.8,0,.8,1.7].flatMap(v=>[-.95,0,.95].map(u=>[u,v]));
const BOREAL_SPOT=[-1.04,-.44,.16,.76,1.36,1.96,2.42].flatMap(v=>[-1.12,0,1.12].map(u=>[u,v]));
const BRASA_SPOT=[-1.4,-.7,0,.8,1.6,2.4,3.25].flatMap(v=>[-1.12,0,1.12].map(u=>[u,v]));
// Bicicleta: cabe em qualquer canto e reabre onde ficou, mesmo no meio do campo ou ao lado de um trator.
const BICYCLE_SPOT=[[0,0],[0,.42],[0,-.42]];
function campaignParking(kind,near,old,first=[],outside=false){
 const parked=Object.keys(CAMP_FLEET).filter(id=>id!==kind&&campOwned(id)).map(campVehiclePose)
  .concat([compactHaul?.pose,compactHaul?.trailer,lastManualCombine,kind!=='old'?campAux.old?.pose:null,kind!=='bicycle'?campAux.bicycle?.pose:null,...spareBodies().map(([,p])=>p)]);
 const wide=kind==='q4'||kind==='boreal'||kind==='brasa',nearby=wide?fleetTargets(kind):[];
 // Mesma folga de quando o esteira era maior: assim ele reabre exatamente onde foi salvo.
 const size=kind==='tracked'?1.18:1;
 const slim=kind==='bicycle',gap=slim?.95:1.62;
 const clear=(q,kept=false)=>{
  if(!q||![q.x,q.z,q.yaw].every(Number.isFinite)||!(kind==='bike'?trailBikeClear(world,q.x,q.z,q.yaw):kind==='bicycle'?bicycleClear(world,q.x,q.z,q.yaw):canTractor(q.x,q.z,q.yaw,false,wide?kind:'tractor'))||!findVehicleExit(kind,q,canWalk))return false;
  const blocks=(x,z)=>{
   const i=world.idx(Math.round(x),Math.round(z));
   return i<0||!canWalk(x,z)||world.land[i]!=null&&!(slim&&kept)||(wide||outside)&&verts?.yard(x,z,1)||nearby.some(t=>t.contains(x,z))||parked.some(v=>v&&Math.hypot(v.x-x,v.z-z)<gap)||
    kind!=='brasa'&&vehicleCovers('brasa',campAux.brasa?.pose,x,z,.5)||kind!=='q4'&&vehicleCovers('q4',campAux.q4?.pose,x,z,.3)||kind!=='boreal'&&vehicleCovers('boreal',campAux.boreal?.pose,x,z,.3);
  };
  return !(kind==='boreal'?BOREAL_SPOT:kind==='brasa'?BRASA_SPOT:kind==='q4'?Q4_SPOT:slim?BICYCLE_SPOT:PARK_SPOT).some(([a,b])=>{
   const c=Math.cos(q.yaw),s=Math.sin(q.yaw);
   return blocks(q.x+(a*c+b*s)*size,q.z+(-a*s+b*c)*size);
  });
 };
 if(clear(old,true))return {x:old.x,z:old.z,yaw:old.yaw};
 for(const q of first)if(clear(q))return q;
 // Entregue o BRASA X6 com pista livre à frente; sem nenhuma, vale a vaga simples.
 const long=kind==='brasa'||kind==='boreal';let tight=null;
 const lane=q=>[1,2,3,4,5].every(d=>canTractor(q.x+d*Math.sin(q.yaw),q.z+d*Math.cos(q.yaw),q.yaw,false,kind));
 for(let d=3;d<=(long?22:13);d++)for(let z=-d;z<=d;z++)for(let x=-d;x<=d;x++){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  const a=near.x+x,b=near.z+z,i=world.idx(a,b);
  if(i<0||farm.contains(i)||world.publicRoads.mask[i]||worksBlocked(i,a,b))continue;
  for(const yaw of [0,Math.PI*.5,Math.PI,-Math.PI*.5]){
   const q={x:a,z:b,yaw};if(!clear(q))continue;
   if(!long||lane(q))return q;
   tight??=q;
  }
 }
 return tight;
}
let loaderPad=null;
function addCampaignLoaderPad(q){
 if(loaderPad)return;const pad=loaderPad=new T.Group();pad.name='Vaga do engate da pá';pad.position.set(q.x,.026,q.z);pad.rotation.y=q.yaw;scene.add(pad);
 const path=[[-.75,-1.05],[-.75,.72],[.75,.72],[.75,-1.05],[-.75,-1.05],[0,-1.05],[0,.24],[-.25,-.15],[0,.24],[.25,-.15]];
 const material=new T.LineBasicMaterial({color:0xffd153});
 pad.add(new T.Line(new T.BufferGeometry().setFromPoints(path.map(([x,z])=>new T.Vector3(x,0,z))),material));
 env.refreshAgriculture({x:q.x-2,z:q.z-3,width:5,depth:8});
}
function parkAgroBike(near,old,bay=null){
 if(campAux.bike)return true;
 const pos=bay??campaignParking('bike',near,old);
 if(!pos)return false;
 const visual=createTrailBike(scene);
 const b=campAux.bike={id:'bike',spec:CAMP_FLEET.bike,pose:pos,visual,controller:null};
 drawAux(b,0,0);return true;
}
// A bicicleta já é do jogador: na Carreira espera ao lado da cabana.
function parkBicycle(near,previous){
 if(campAux.bicycle)return true;
 // Encostada na lateral da cabana, de frente para a estrada.
 const yard=campHome?[[2.62,2.35],[2.62,1.2],[-2.62,.6],[2.62,-.4],[-2.62,-.8]].map(([x,z])=>{
  const p=localPoint(campHome,x,z),q=localPoint(campHome,x,z+1);return {x:p.x,z:p.z,yaw:Math.atan2(q.x-p.x,q.z-p.z)};
 }):[];
 const pos=near&&campaignParking('bicycle',near,previous,yard);if(!pos)return false;
 const v=campAux.bicycle={id:'bicycle',spec:BICYCLE,pose:pos,visual:createBicycle(scene),controller:null};
 drawAux(v,0,0);return true;
}
function parkUTV(near,old,bay=null){
 if(campAux.utv)return true;
 const pos=bay??campaignParking('utv',near,old);if(!pos)return false;
 const v=campAux.utv={id:'utv',spec:CAMP_FLEET.utv,pose:pos,visual:createUTV(scene),controller:null};
 drawAux(v,0,0);return true;
}
// bay: vaga da exposição onde o veículo acabou de ser comprado.
function prepareCampaignVehicle(id,saved=null,bay=null){
 const shop=campSites.shop,anchor=shop,gate=verts?{x:verts.site.x+5,z:verts.site.z+27}:anchor;
 if(id==='bike')return parkAgroBike(anchor,saved?.fleetPos?.bike,bay);
 if(id==='utv')return parkUTV(anchor,saved?.fleetPos?.utv,bay);
 if(id==='truck'){
  if(!haul.ensure(bay))return false;
  truckMesh??=createAgroTruck(scene,{item:()=>haul?.item});truckMesh.render(gradeTractor(haul.pose,'truck'),0,haul.cargo);
  return true;
 }
 if(id==='plane'){
  if(planeMesh)return true;
  const free=(i,x,z)=>!worksBlocked(i,x??world.coords(i).x,z??world.coords(i).z)&&!earth.hasGround(x??world.coords(i).x,z??world.coords(i).z);
  const strip=airstripAvailable(world,saved?.airstrip,free)?saved.airstrip:findAirstrip(world,map.spawn,free);
  if(!strip)return false;
  airstrip=strip;env.refreshAgriculture(strip);planeMesh=createAgroPlane(scene,strip);
  planeState=restorePlane(saved?.airplane,strip,world,clearPlaneGround);
  planeInvert=saved?.planeInvert===true;planeMesh.render(planeState);return true;
 }
 if(id==='raptor'){
  if(raptorDrive)return true;
  const spot=bay??raptorDisplaySpot(world,verts?{x:verts.site.x+1,z:verts.site.z+21}:shop,(i,x,z)=>!worksBlocked(i,x,z)&&!earth.hasGround(x,z));
  if(!spot)return false;
  const r=restoreRaptor(saved?.raptor,raptorLand,bay??spot);
  raptorDrive=createRaptorDrive(bikeLand??raptorLand,r.pose,r.mode==='2H'?'2H':'4H');raptorMesh=createRangerRaptor(scene);
  raptorLights=saved?.raptor?.headlights===true;raptorDrive.state.headlights=raptorLights;raptorMesh.render(raptorDrive.state);
  raptorDirt=createRaptorDirt(scene,raptorLand);raptorRouteVisual=createRaptorRouteVisual(scene,raptorLand);setRaptorScreen();
  const prev=raptorGoal(saved?.raptor?.destination);
  if(prev){raptorNav={...prev,route:[],progress:0,arrived:false};refreshRaptorRoute();}
  return true;
 }
 if(id==='tractor'){
  const pos=campaignParking(id,bay?gate:anchor,saved?.tractorPose,[],!!bay);
  if(!pos)return false;
  const clear=(i,x,z)=>!worksBlocked(i,x,z)&&!verts?.yard(x,z,2)&&!earth.hasGround(x,z)&&Math.hypot(x-pos.x,z-pos.z)>2.3;
  const yard=restoreImplementYard(world,saved?.largeTools)||findImplementYard(world,pos,clear);
  const stand=earth.stand??chooseLoaderStand(world,yard??anchor,(i,x,z)=>clear(i,x,z)&&(!yard||Math.hypot(x-yard.x,z-yard.z)>3.8));
  if(!yard||!stand)return false;
  tractorPose=bay??pos;largeYard=yard;earth.setStand(stand);addCampaignLoaderPad(stand);
  largeRack=createFarmImplements(world,yard,saved?.largeTools,tractorPose,false,
   {hitchOffset:.88,halfWidth:0,solid:id=>looseSolid('big:'+id),external:(x,z)=>compactRack.ownOccupies(x,z)||trailerOccupies(compactHaul.trailer,x,z,.1)});
  largeTools.root.visible=false;largeTools=createFarmImplementModels(scene);largeTools.render(largeRack,tractorPose);
  tractor.setLoader(earth.mounted,stand);tractor.configureLoader(saved?.loaderPose);
  tractor.root.visible=true;tractor.render(gradeTractor(tractorPose));el('earthMenu').hidden=false;
  env.refreshAgriculture({x:yard.x-4,z:yard.z-4,width:8,depth:8});return true;
 }
 return parkWideTractor(id,anchor,saved?.fleetPos?.[id],bay,gate);
}
// Tratores com engate de três pontos e implementos próprios.
const fabKits=()=>[campAux.medium,campAux.tracked,campAux.q4,campAux.boreal,campAux.brasa,campAux.old].filter(a=>a?.fab);
const fabContains=(x,z,pad)=>!!fabPool?.parkedAt(x,z,pad)||fabKits().some(a=>a.fab.contains(x,z,pad));
function fabSpace(pin,id,parking=false,delivery=false,v=campAux.medium,item=null){
 // Discard distant machines once per pose, before probing the implement.
 const nearby=(p)=>p&&Math.abs(p.x-pin.x)<6&&Math.abs(p.z-pin.z)<6;
 const obstacles=[['tractor',campOwned('tractor')?tractorDrive?.pose??tractorPose:null],
  ['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],
  ['combine',helperCombine&&combinePark?combinePark:lastManualCombine],['plane',planeState?.ground?planeState:null]]
  .filter(([id,p])=>nearby(p));
 for(const a of Object.values(campAux))if(a!==v&&a.visual.root.visible&&nearby(a.pose))obstacles.push([a.id,a.pose]);
 for(const body of spareBodies())if(nearby(body[1]))obstacles.push(body);
 // A free bay must also have a clear lane for the tractor to reverse into.
 if(delivery&&id!=='plow'){
  const c=Math.cos(pin.yaw),s=Math.sin(pin.yaw);
  const big=v.visual.hitchBack??0;
  for(let d=1.1+big;d<=2.61+big;d+=.1){
   const x=pin.x+s*d,z=pin.z+c*d;
   if(!canTractor(x,z,pin.yaw,false,v.id))return false;
   for(const a of big?[-.95,0,.95]:[-.72,0,.72])for(const b of big?[-1.4,-.7,0,.8,1.65]:[-.85,0,1.06]){
    const u=x+a*c+b*s,w=z-a*s+b*c;
    if(obstacles.some(([kind,p])=>vehicleCovers(kind,p,u,w,.12))||trailerOccupies(compactHaul?.trailer,u,w,.1)||
       compactRack?.ownOccupies(u,w)||largeRack?.ownOccupies(u,w))return false;
   }
  }
 }
 const y=parking?earth.height(pin.x,pin.z):0;
 const others=fabKits().filter(a=>a!==v);
 return !fabFootprint(pin,(x,z)=>!heavyPointClear(v.id,x,z,.12)||others.some(a=>a.fab.contains(x,z,.10,item))||
  !parking&&v.fab?.parkedAt(x,z,.10,id)||
  parking&&(Math.abs(earth.height(x,z)-y)>.16||vehicleCovers(v.id,v.pose,x,z,.04))||
  obstacles.some(([id,p])=>vehicleCovers(id,p,x,z,.06))||
  trailerOccupies(compactHaul?.trailer,x,z,.08)||compactRack?.ownOccupies(x,z)||largeRack?.ownOccupies(x,z),id);
}
// Na Carreira o adubo é comprado; no Sandbox é livre.
const noFertilizer=()=>isCampaign&&!campaign.fertilizerStock();
const NO_FERTILIZER='Sem adubo. Compre no Mercado Agrícola.';
function mountFabHitch(v,previous,kit){
 const pool=kit?null:fabPool;
 v.fab=createFabHitch(scene,v,previous,{kit,pool,solid:id=>looseSolid(v.id+':'+id),height:earth.height,dry:noFertilizer,free:(p,id,delivery,item)=>!(isCampaign&&delivery&&(verts?.yard(p.x,p.z,2)||world.publicRoads.mask[world.idx(Math.round(p.x),Math.round(p.z))]))&&fabSpace(p,id,true,delivery,v,item),
  // Partida de antes de o trator crescer: o implemento que ficou debaixo dele ganha outra vaga.
  valid:(p,id)=>world.idx(Math.round(p.x),Math.round(p.z))>=0&&!fabFootprint(p,(x,z)=>world.idx(Math.round(x),Math.round(z))<0||!!v.visual.hitchBack&&vehicleCovers(v.id,v.pose,x,z,.03),id)});
 // O primeiro trator grande traz o jogo de implementos; os seguintes usam o que já existe.
 if(pool)for(const id of IMPLEMENT_IDS)if(!pool.items.some(i=>i.id===id)){
  const item=pool.add(id,nextImplementId(pool));if(!v.fab.deliver(item))landImplement(item,v.pose);setDelivered=true;
 }
 drawAux(v,0,0);
}
// Vaga no chão para um implemento sem trator por perto.
function landImplement(item,near){
 const ghost={id:'medium',pose:null,visual:{}};
 for(let d=2;d<=22;d+=1)for(let i=0;i<8+d*2;i++){
  const a=i*2*Math.PI/(8+d*2),pin={x:near.x+d*Math.sin(a),z:near.z+d*Math.cos(a),yaw:0},k=world.idx(Math.round(pin.x),Math.round(pin.z));
  if(k<0||farm.contains(k)||world.publicRoads.mask[k]||verts?.yard(pin.x,pin.z,2)||!fabPool.clear(item,pin)||!fabSpace(pin,item.id,true,false,ghost,item))continue;
  fabPool.park(item,pin);return true;
 }
 return false;
}
// Abre os implementos gravados antes dos tratores; os engatados são assumidos pelo trator que os levava.
function setupImplements(saved){
 fabPool=createFabPool(scene,{height:earth.height,solid:uid=>looseSolid('imp:'+uid)});
 const {items,hitched}=readImplements(saved,campOwned);
 for(const q of items){
  const item=fabPool.add(q.id,q.uid);
  if(item&&q.at&&!q.held&&world.idx(Math.round(q.at.x),Math.round(q.at.z))>=0&&fabPool.clear(item,q.at,.05))fabPool.park(item,q.at);
 }
 for(const [kind,uid] of Object.entries(hitched))saved.fleetPos[kind].toolUid=uid;
}
// Quem ficou sem lugar nem trator volta para perto da concessionária.
function settleImplements(){
 const near=verts?{x:verts.site.x+5,z:verts.site.z+27}:campSites.shop;
 for(const item of fabPool.items)if(!item.parked&&!item.holder)landImplement(item,near);
}
function fabHitch(){
 if(!fabTractor(aux?.id)&&aux?.id!=='old'||!aux.tool||!aux.fab)return;
 const note=aux.fab.release(!!towing.cable);
 syncAux(note);vehicleQuickNotice(note);
 if(aux.fab.busy)setQuickMenu(false);
}
// Motor fraco: perde força na subida, às vezes morre e precisa de nova partida.
const oldStallDelay=()=>45+Math.random()*75;
function oldTractorStep(v,dt,throttle){
 if(v.failIn>0){v.failIn-=dt;if(v.failIn<=0){v.engine=false;v.crank=0;cutInputs();syncAux();vehicleQuickNotice('Não pegou. Tente de novo.');}return 0;}
 if(v.crank>0){v.crank-=dt;return 0;}
 if(!v.engine){if(throttle&&!v.warned){v.warned=true;vehicleQuickNotice('Motor desligado. Toque em Ligar.');}return 0;}
 v.warned=false;
 const dir=Math.sign(throttle||v.pose.speed||1),a=Math.sin(v.pose.yaw)*dir*.8,b=Math.cos(v.pose.yaw)*dir*.8;
 const rise=(earth.height(v.pose.x+a,v.pose.z+b)-earth.height(v.pose.x-a,v.pose.z-b))/1.6;
 const pull=Math.max(.22,Math.min(1,1-Math.max(0,rise)*5.5));
 v.stallIn=(v.stallIn??oldStallDelay())-dt*(1+2.5*(1-pull)+Math.abs(throttle)*.5);
 if(v.stallIn<=0){v.engine=false;v.stallIn=oldStallDelay();cutInputs();syncAux();vehicleQuickNotice('O motor morreu. Toque em Ligar.');return 0;}
 return throttle*pull;
}
// Partida: todo veículo entra desligado e só anda e usa as funções depois de ligar.
// Os novos pegam sempre; só o trator velho falha e morre sozinho.
let engineOn=false,engineCrank=0;
const ENGINE_CRANK=.6;
const driving=()=>mode!=='map'&&mode!=='walk';
const engineRunning=()=>!driving()||mode==='bicycle'||(mode==='old'?!!aux?.engine&&!(aux.crank>0)&&!(aux.failIn>0):engineOn&&engineCrank<=0);
function cutInputs(){
 keys.clear();drivingTouch.reset();raptorPedals.reset();raptorHeld.clear();raptorPointers.clear();loaderTouch.reset();loaderKeys.clear();
 resetExcInputs();resetFlightTouch();mecaLeft.reset?.();mecaRight.reset?.();wheelLeft.reset();wheelRight.reset();
}
function syncEngine(){
 const on=mode==='old'?!!aux?.engine:engineOn,busy=mode==='old'?aux?.crank>0||aux?.failIn>0:engineCrank>0;
 el('engineStart').hidden=!driving()||mode==='bicycle';
 uiText(el('engineLabel'),busy?'Ligando':on?'Desligar':'Ligar');
 el('engineStart').setAttribute('aria-pressed',String(on));
 op.dataset.engine=engineRunning()?'on':'off';
 if(aux?.id==='bucketwheel')syncBucketWheel();if(aux?.id==='mineHauler')syncMineHauler();
}
function ignition(){
 if(!driving()||mode==='bicycle')return;
 if(mode==='old'){oldIgnition();syncEngine();return;}
 if(engineCrank>0)return;
 if(tractorCam?.showBoreal){
  tractorCam.showBoreal=false;tractorCam.orbit=tractorCam.elevation=0;
  applyTractorCamera(0,true);
 }
 if(engineOn){engineOn=false;cutInputs();if(aux?.id==='bucketwheel'){aux.process.stop();aux.controller?.stop();}if(aux?.id==='mineHauler'){aux.process.stop();aux.pose.speed=0;}}else{engineOn=true;engineCrank=ENGINE_CRANK;}
 syncEngine();
}
function oldIgnition(){
 const v=aux;if(v?.id!=='old'||v.crank>0||v.failIn>0)return;
 if(v.engine){v.engine=false;cutInputs();syncAux();return;}
 // Pega quase sempre; nunca falha duas vezes seguidas.
 v.engine=true;v.crank=1.2;const fail=!v.failed&&Math.random()<.25;v.failed=fail;v.failIn=fail?1:0;
 v.stallIn??=oldStallDelay();syncAux();
}
function parkOldTractor(previous){
 if(campAux.old)return true;
 const near=campHome?{x:campHome.x,z:campHome.z}:campSites?.shop;
 if(!near)return false;
 const pos=campaignParking('old',near,previous);
 if(!pos)return false;
 const v=campAux.old={id:'old',spec:OLD_TRACTOR,pose:pos,visual:createOldTractor(scene,OLD_TRACTOR.scale),tool:null,down:false,controller:null,warning:false,lights:0};
 v.visual.root.name=OLD_TRACTOR.name;
 // O arado, a plantadora e a colheitadeira velhos ficam estacionados perto do trator.
 mountFabHitch(v,previous,['oldPlow','oldSeed','oldHarvest']);return true;
}
function parkWideTractor(id,anchor,previous,bay=null,gate=anchor){
 if(!fabTractor(id))return false;
 if(campAux[id])return true;
 const spec=CAMP_FLEET[id];
 const restore=fabTractor(id)&&previous&&[previous.x,previous.z,previous.yaw].every(Number.isFinite)&&
  canTractor(previous.x,previous.z,previous.yaw,false,id);
 // O Q4 e o BRASA cresceram: se um deles não cabe mais onde foi salvo, procure primeiro a vaga livre mais próxima dali.
 const beside=!restore&&(id==='q4'||id==='brasa')&&previous&&[previous.x,previous.z].every(Number.isFinite)?campaignParking(id,{x:Math.round(previous.x),z:Math.round(previous.z)},null):null;
 const pos=restore?{x:previous.x,z:previous.z,yaw:previous.yaw}:beside??(bay?fabTractor(id)?campaignParking(id,gate,null,[],true):bay:campaignParking(id,anchor,previous));
 if(!pos)return false;
 const visual=id==='boreal'?createBoreal(scene):id==='brasa'?createBrasa(scene):id==='q4'?createQ4(scene):id==='medium'?createMedium(scene,spec.scale):createAgroTractor(scene,{accent:spec.paint,scale:spec.scale,tracked:true});
 const v=campAux[id]={id,spec,pose:pos,visual,tool:null,down:false,controller:null,warning:true,lights:0};
 visual.root.name=spec.name;
 if(fabTractor(id)&&isCampaign)mountFabHitch(v,previous);else drawAux(v,0,0);
 // Os implementos foram para fora do portão; o trator continua na vaga da exposição.
 if(bay&&pos!==bay){v.pose={...bay};drawAux(v,0,0);}
 return true;
}
// The pedestrian collision mask includes the whole trunk and remains in
// force for walking/light vehicles. Heavy equipment uses physical support.
function heavyPointClear(kind,x,z,r=.16,allowStanding=false){
 if(kind!=='combine'&&headerObstacle(x,z,r))return false;
 if(verts?.blocks(x,z,true)||marketView?.blocks(x,z,true)||shed?.blocks(x,z,true))return false;
 if(!isSandbox||!heavyGround)return canWalk(x,z);
 const i=world.idx(Math.round(x),Math.round(z));
 if(i<0||verts?.blocks(x,z,true)||baseAgroBlock(i)||campHome&&houseBlocks(campHome,x,z)||
   (riverTrial?.depth(x,z)??0)>=.43||
   (!allowStanding&&sandboxTrees?.blocks(x,z,r,env.treePresent,false))||sandboxTrees?.fallingBlocks(x,z,r)||
   demolition?.blocks(x,z,r,{rubble:false})||heavyGround.blocked(kind,x,z,r))return false;
 return true;
}
function batGround(p){const base=excavatorGround(p,earth.height);return heavyGround?.support('excavator',p,base)??base;}
function wheelSupport(p){const base=wheelGround(p,earth.height);return {...p,...(heavyGround?.support('bucketwheel',p,base)??base)};}
function wheelBaseClear(p,previous=null){
 const occupied=[['tractor',tractorPose],['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],['plane',planeState?.ground?planeState:null],['combine',lastManualCombine],...Object.entries(campAux).filter(([id])=>id!=='bucketwheel').map(([id,q])=>[id,q.pose])];
 const centre=earth.height(p.x,p.z);if(!Number.isFinite(centre))return false;
 return wheelFits(p,(x,z)=>heavyPointClear('bucketwheel',x,z)&&Math.abs(earth.height(x,z)-centre)<2.1&&
  !occupied.some(([id,q])=>vehicleCovers(id,q,x,z,.20))&&!trailerOccupies(compactHaul?.trailer,x,z,.12)&&!compactRack?.ownOccupies(x,z)&&!largeRack?.ownOccupies(x,z));
}
function wheelReach(p,arm){
 const q=wheelLocal(arm,0,0,WHEEL_GEOMETRY.length),w=wheelWorld(wheelSupport(p),arm,q),out=wheelDischarge(wheelSupport(p),arm);
 const r=WHEEL_GEOMETRY.radius+1;
 return [w,out].every(t=>t.x>r&&t.x<world.W-r&&t.z>r&&t.z<world.H-r);
}
function mineSupport(p){const base=mineGround(p,earth.height);return {...p,...(heavyGround?.support('mineHauler',p,base)??base)};}
function mineClear(p,spawn=false){
 const h=earth.height(p.x,p.z),others=fleetTargets('mineHauler').filter(t=>(!t.id.includes(':')&&t.id!=='trailer'||looseSolid(t.id))&&!fleetDamage?.erased(t.id)&&Math.hypot(p.x-t.pose.x,p.z-t.pose.z)<19);
 if(!Number.isFinite(h))return false;
 return mineFits(p,(x,z)=>heavyPointClear('mineHauler',x,z)&&Math.abs(earth.height(x,z)-h)<2.25&&!others.some(t=>t.contains(x,z))&&(!spawn||earth.allowed(Math.round(x),Math.round(z))&&!farm.contains(world.idx(Math.round(x),Math.round(z)))));
}
function parkMineHauler(anchor,old){
 if(!isSandbox)return;
 const safe=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)&&mineClear(p,true);
 let p=old&&safe(old)?{x:old.x,z:old.z,yaw:old.yaw}:null;
 for(let d=42;!p&&d<91;d+=6)for(let z=-d;!p&&z<=d;z+=6)for(let x=-d;!p&&x<=d;x+=6){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  const q={x:Math.round(anchor.x+x),z:Math.round(anchor.z+z),yaw:0};
  if(q.x<10||q.z<10||q.x>world.W-11||q.z>world.H-11)continue;
  if(safe(q))p=q;
 }
 if(!p&&old&&[old.x,old.z,old.yaw].every(Number.isFinite)&&world.idx(Math.round(old.x),Math.round(old.z))>=0)p={x:old.x,z:old.z,yaw:old.yaw};if(!p)return;
 const v=campAux.mineHauler={id:'mineHauler',spec:MINE_HAULER,pose:p,process:createMineHauler(old?.process),visual:createMineHaulerModel(scene),controller:null};drawAux(v,0,0);
}
function syncMineHauler(){
 const v=aux;if(v?.id!=='mineHauler')return;const proc=v.process,on=engineRunning()&&!fleetDamage?.broken(v.id),moving=Math.abs(v.pose.speed??0)>.23;
 el('mineControls').hidden=false;el('mineIntake').disabled=!on||proc.locked;el('mineDump').disabled=!on||moving||!proc.amount&&!proc.dumping;el('mineIntake').setAttribute('aria-pressed',String(proc.intake));el('mineDump').setAttribute('aria-pressed',String(proc.dumping));
 uiText(el('mineIntake'),proc.intake?'Parar coleta':'Coletar terra');uiText(el('mineDump'),proc.dumping?'Baixar caçamba':'Despejar');uiText(el('mineLoad'),Math.round(100*proc.amount/MINE_HAULER.capacity)+'% · '+proc.amount+' / '+MINE_HAULER.capacity);
 uiText(el('operationInfo'),!on?'Motor desligado · toque em Ligar':proc.dumping?'Basculamento · descarga traseira':proc.angle>.07?'Baixando caçamba':proc.intake?(proc.amount===MINE_HAULER.capacity?'Caçamba cheia':proc.flow>0?'Coletando terra removida':'Aproxime-se de um monte de terra'): 'MAMMOTH · transporte de terra');
}
function toggleMineIntake(){if(aux?.id!=='mineHauler'||!engineRunning()||panel.open)return;aux.process.toggleIntake();syncMineHauler();}
function toggleMineDump(){if(aux?.id!=='mineHauler'||!engineRunning()||panel.open)return;aux.process.toggleDump(aux.pose.speed);syncMineHauler();}
function driveMineHauler(v,dt,dirs){
 const on=engineRunning()&&!fleetDamage?.broken(v.id),proc=v.process;
 let {throttle,turn}=vehicleAxes(dirs,drivingTouch.state);
 if(!on||proc.locked)throttle=turn=0;
 const travel=v.controller.update(dt,throttle*(proc.intake?.43:1)*(1-.28*proc.amount/MINE_HAULER.capacity),turn);v.pose=v.controller.pose;
 const p=mineSupport(v.pose),protect=(x,z)=>{const dx=x-p.x,dz=z-p.z,c=Math.cos(p.yaw),s=Math.sin(p.yaw),u=dx*c-dz*s,w=dx*s+dz*c;return Math.abs(u)<MINE_HAULER.width+.1&&w>-MINE_HAULER.tail-.1&&w<5.25;};
 proc.step(dt,p,earth,{protect,enabled:on});drawAux(v,dt,travel);syncMineHauler();applyTractorCamera(dt);
}
function parkBucketWheel(anchor,old){
 if(!isSandbox)return;
 const safe=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)&&wheelBaseClear(p)&&wheelReach(p,WHEEL_PARK);
 let p=old&&safe(old)?{x:old.x,z:old.z,yaw:old.yaw}:null;
 for(let d=28;!p&&d<=88;d+=4)for(let z=-d;!p&&z<=d;z+=4)for(let x=-d;!p&&x<=d;x+=4){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  const a=Math.round(anchor.x+x),b=Math.round(anchor.z+z);
  if(!earth.allowed(a,b)||farm.contains(world.idx(a,b)))continue;
  for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){
   const q={x:a,z:b,yaw};if(!safe(q))continue;
   if(!wheelFits(q,(x,z)=>earth.allowed(Math.round(x),Math.round(z))&&!farm.contains(world.idx(Math.round(x),Math.round(z)))))continue;
   const rear=wheelDischarge(wheelSupport(q),WHEEL_PARK);if(!earth.allowed(Math.round(rear.x),Math.round(rear.z)))continue;
   p=q;break;
  }
 }
 if(!p)return;
 const v=campAux.bucketwheel={id:'bucketwheel',spec:WHEEL_MACHINE,pose:p,arm:wheelArm(old?.arm),process:createWheelProcess(old?.process),visual:createBucketWheel(scene),controller:null};
 drawAux(v,0,0);
}
function syncBucketWheel(){
 const v=aux;if(v?.id!=='bucketwheel')return;
 el('wheelControls').hidden=false;el('driveTouch').hidden=true;el('wheelPower').disabled=!engineRunning();el('wheelPower').setAttribute('aria-pressed',String(v.process.enabled));
 uiText(el('wheelPower'),v.process.enabled?'Parar roda':'Ligar roda');
 uiText(el('wheelState'),(v.process.enabled?'RODA LIGADA':'RODA PARADA')+' · '+v.process.amount+' porções na esteira');
 uiText(el('operationInfo'),!engineRunning()?'Motor desligado · toque em Ligar':v.process.notice||'Analógico E: dirigir · D: giro e lança');
}
function toggleBucketWheel(){
 if(aux?.id!=='bucketwheel'||panel.open||!engineRunning())return;
 aux.process.toggle();syncBucketWheel();
}
function protectWheel(v,x,z){return physicalVehicleCovers('bucketwheel',v.pose,x,z,.32);}
function advanceWheel(v,dt,canCut){
 const p=wheelSupport(v.pose);
 v.process.step(dt,p,v.arm,earth,{canCut,protect:(x,z)=>protectWheel(v,x,z)});
}
function driveBucketWheel(v,dt,dirs){
 if(fleetDamage?.broken('bucketwheel')||!engineRunning()){v.process.stop();v.controller.stop();syncBucketWheel();applyTractorCamera(dt);return;}
 const left=wheelLeft.state,right=wheelRight.state,k=key=>Number(loaderKeys.has(key));
 const forward=left.held?left.forward:Number(dirs.has('up'))-Number(dirs.has('down'));
 const steer=left.held?left.x:Number(dirs.has('right'))-Number(dirs.has('left'));
 const az=right.held?right.x:k('KeyL')-k('KeyJ'),lift=right.held?right.forward:k('KeyI')-k('KeyK');
 v.controller.update(dt,forward,steer);v.pose=v.controller.pose;
 const old=v.arm,request=wheelArm({swing:old.swing-az*dt*.26,tilt:old.tilt-lift*dt*.22});
 const p=wheelSupport(v.pose);
 // Never shove the rigid wheel deeply through a solid bank. A running
 // wheel progressively lowers the ground and the requested arm may follow.
 const oldGap=wheelGap(p,old,earth.height),newGap=wheelGap(p,request,earth.height);
 if(wheelReach(v.pose,request)&&newGap>=Math.min(-.82,oldGap)-.002)v.arm=request;
 else if(lift>0)v.arm=wheelArm({swing:old.swing,tilt:request.tilt});
 if(v.process.enabled){
  // Use the full cutting face, not only movement of the wheel centre.
  // The spinning wheel also works while the chassis is stationary.
  const felled=sandboxTrees?.hitWheel(wheelEdge(p,v.arm),p.yaw+v.arm.swing,env.treePresent);
  for(const q of felled??[])env.refreshAgriculture({x:q.i,z:q.j,width:1,depth:1});
 }
 advanceWheel(v,dt,true);drawAux(v,dt,0);syncBucketWheel();applyTractorCamera(dt);
}
function motorGraderGround(p){const base=graderGround(p,earth.height);return heavyGround?.support('grader',p,base)??base;}
function graderClear(p){
 const parked=[['tractor',tractorPose],['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],
  ['plane',planeState?.ground?planeState:null],['combine',lastManualCombine],...Object.entries(campAux).filter(([id])=>id!=='grader').map(([id,q])=>[id,q.pose])];
 const level=earth.height(p.x,p.z);
 return graderFits(p,(x,z)=>heavyPointClear('grader',x,z)&&Math.abs(earth.height(x,z)-level)<1.25&&
  !parked.some(([id,q])=>vehicleCovers(id,q,x,z,.20))&&!trailerOccupies(compactHaul?.trailer,x,z,.11)&&
  !compactRack?.ownOccupies(x,z)&&!largeRack?.ownOccupies(x,z));
}
function parkGrader(anchor,old){
 const safe=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)&&graderClear(p);
 let p=safe(old)?{x:old.x,z:old.z,yaw:old.yaw}:null;
 for(let d=5;!p&&d<=24;d++)for(let z=-d;!p&&z<=d;z++)for(let x=-d;!p&&x<=d;x++){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  const a=Math.round(anchor.x+x),b=Math.round(anchor.z+z);
  if(!earth.allowed(a,b))continue;
  for(const yaw of [0,Math.PI/2])if(safe({x:a,z:b,yaw})){p={x:a,z:b,yaw};break;}
 }
 if(!p)return;
 const v=campAux.grader={id:'grader',spec:GRADER,pose:p,visual:createMotorGrader(scene),controller:null,down:false,angle:1,pass:0,engage:0,moved:false};
 drawAux(v,0,0);
}
function excavatorClear(p,previous=null){
 const occupied=[['tractor',tractorPose],['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],
  ['plane',planeState?.ground?planeState:null],['combine',lastManualCombine],...Object.entries(campAux).filter(([id])=>id!=='excavator').map(([id,q])=>[id,q.pose])];
 return excavatorTerrainPassable(p,earth.height,previous)&&excavatorFits(p,(x,z)=>heavyPointClear('excavator',x,z)&&
  !occupied.some(([id,v])=>vehicleCovers(id,v,x,z,.19))&&!trailerOccupies(compactHaul?.trailer,x,z,.11)&&
  !compactRack?.ownOccupies(x,z)&&!largeRack?.ownOccupies(x,z));
}
function parkExcavator(anchor,old){
 const safe=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)&&excavatorClear(p);
 // Reabrir a partida não desloca a máquina que parou na borda da própria escavação.
 let p=old&&[old.x,old.z,old.yaw].every(Number.isFinite)&&excavatorClear(old,old)?{x:old.x,z:old.z,yaw:old.yaw}:null;
 for(let d=5;!p&&d<=25;d++)for(let z=-d;!p&&z<=d;z++)for(let x=-d;!p&&x<=d;x++){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  const a=Math.round(anchor.x+x),b=Math.round(anchor.z+z);
  if(!earth.allowed(a,b))continue;
  for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){
   const q={x:a,z:b,yaw},tip=excavatorTip(q,DIG);
   if(safe(q)&&earth.allowed(Math.round(tip.x),Math.round(tip.z))){p=q;break;}
  }
 }
 if(!p)return;
 const v=campAux.excavator={id:'excavator',spec:EXCAVATOR,pose:p,visual:createBatExcavator(scene),arm:excavatorArm(old?.arm),
  controller:null,working:false,goal:null,timer:0,notice:'',noticeTime:0};
 drawAux(v,0,0);
}
const excAxisLabels={
 swing:['Giro da cabine','← esquerda · → direita','← direita · → esquerda'],
 stick:['Braço','↑ estender · ↓ recolher','↑ recolher · ↓ estender'],
 boom:['Lança','↑ baixar · ↓ levantar','↑ levantar · ↓ baixar'],
 bucket:['Concha','← recolher · → despejar','← despejar · → recolher'],
 trackLeft:['Esteira esquerda','↑ frente · ↓ ré','↑ ré · ↓ frente'],
 trackRight:['Esteira direita','↑ frente · ↓ ré','↑ ré · ↓ frente']
};
function saveExcPrefs(){try{localStorage.setItem(EXC_CONTROL_KEY,JSON.stringify(excPrefs));}catch{}}
function showExcControls(){
 if(aux?.id!=='excavator')return;
 drivingTouch.reset();resetExcInputs();aux?.controller?.stop?.();keys.clear();loaderKeys.clear();
 showPanel('Controles da escavadeira');
 lines('Analógicos: giro/braço e lança/concha. Alavancas E e D: cada uma move sua esteira para frente ou para trás. Solte para voltar ao neutro. No teclado: T/G (E), Y/H (D).','Toque no movimento que estiver ao contrário. A alteração fica salva neste navegador.');
 const rows=document.createElement('div');rows.className='rows';
 for(const [key,[name,normal,inverted]] of Object.entries(excAxisLabels)){
  const b=button(name+' · '+(excPrefs[key]?inverted:normal),()=>{excPrefs[key]=!excPrefs[key];saveExcPrefs();showExcControls();});
  b.setAttribute('aria-pressed',String(excPrefs[key]));rows.append(b);
 }
 rows.append(button('Inverter os dois analógicos',()=>{for(const key of ['swing','stick','boom','bucket'])excPrefs[key]=!excPrefs[key];saveExcPrefs();showExcControls();}),button('Restaurar padrão ISO',()=>{excPrefs=excavatorControlPrefs(null);saveExcPrefs();showExcControls();}),button('Voltar à escavadeira',()=>{closePanel();syncExc();}));
 panelBody.append(rows);
}
function syncExc(){
 const v=aux;if(v?.id!=='excavator')return;
 el('excSetup').hidden=false;el('excControls').hidden=false;el('driveTouch').hidden=true;
 el('auxTool').hidden=el('excScoop').hidden=false;
 uiText(implement,'Recolher braço');
 implement.setAttribute('aria-pressed',String(!!v.goal));uiText(el('auxTool'),'Posicionar concha');
 const load=Math.round(earth.excavator.length/EARTH_CAPACITY*100);
 uiText(el('excScoop'),load===100?'Concha cheia · 100%':'Recolher · '+load+'%');
 el('excScoop').disabled=load===100;
 uiText(el('operationInfo'),'Concha '+load+'% · '+(v.noticeTime>0?v.notice:'Analógicos do braço · E/D: esteiras independentes.'));
}
function toggleExc(){
 const v=aux;if(v?.id!=='excavator')return;
 resetExcInputs();v.controller.stop();keys.clear();loaderKeys.clear();
 v.noticeTime=0;v.digCredit=0;v.goal=excavatorArm({...PARK,swing:v.arm.swing});syncExc();
}
function prepExc(){if(aux?.id==='excavator'&&aux.working)aux.goal={...DIG,swing:aux.arm.swing};}
function digNotice(v,out){
 const msg={cut:'Terra recolhida · continue o movimento ou levante para transportar.',full:'Concha cheia · levante e despeje a terra.',protected:'Obstáculo ou esteira da máquina · mova a concha para solo livre.',noBite:'Mova a borda da concha para dentro da terra.',open:'Recolha a concha para escavar, em vez de despejar.',air:'Encoste os dentes ou a borda da concha no solo e mova o braço.'};
 v.notice=msg[out.reason]??'';v.noticeTime=1.1;syncExc();
}
function scooping(v,manual=false){
 if(v?.id!=='excavator'||!v.working)return 0;
 const g=batGround(v.pose),p={...v.pose,...g};
 const out=excavatorDig(earth,p,v.arm,v.arm,{manual,pressure:!manual});
 if(manual){digNotice(v,out);if(out.gained)save();}
 return out.gained;
}
function driveExc(v,dt,dirs){
 v.noticeTime=Math.max(0,v.noticeTime-dt);
 const tracks=excavatorLevers(excTrackLeft.state,excTrackRight.state,excTrackKeys,excPrefs);
 if(Math.abs(tracks.left)+Math.abs(tracks.right)>.02)v.goal=null;
 v.controller.updateTracks(dt,tracks.left,tracks.right);v.pose=v.controller.pose;
 {
  const cmd=excavatorArmCommands(excLeft.state,excRight.state,dirs,loaderKeys,excPrefs);
  if(v.working&&Object.values(cmd).some(n=>Math.abs(n)>.04))v.goal=null;
  let next;
  if(v.goal){
   next={...v.arm};let remainder=0;
   for(const id of ['swing','boom','stick','tilt']){
    const d=id==='swing'?Math.atan2(Math.sin(v.goal[id]-next[id]),Math.cos(v.goal[id]-next[id])):v.goal[id]-next[id];
    const speed=id==='tilt'?1.5:.94;next[id]+=Math.sign(d)*Math.min(Math.abs(d),dt*speed);remainder+=Math.abs(d);
   }
   if(remainder<.015){next=v.goal;v.goal=null;}
   const adjusted=stepExcavatorArm(v.arm,{...next,swing:Math.atan2(Math.sin(next.swing),Math.cos(next.swing))});
   next=adjusted.arm;
   if(adjusted.stop){
    v.goal=null;
    if(v.working){v.notice='Limite do braço. Abra a concha ou estenda o braço para continuar.';v.noticeTime=1.3;}
   }
  }else{
   const adjusted=driveArm(v.arm,dt,cmd);
   next=adjusted.arm;
   if(adjusted.stop&&v.working){v.notice='Limite do braço. Abra a concha ou estenda o braço para continuar.';v.noticeTime=1.3;}
  }
  const g=batGround(v.pose),p={...v.pose,...g},old=excavatorTip(p,v.arm,g.ground),requested=excavatorTip(p,next,g.ground);
  // Any controlled lateral cutting, stick motion or pressure downward
  // can cut. Lifting alone or opening to discharge cannot collect soil.
  const pressure=cmd.boom<-.06||Math.abs(cmd.stick)>.06||Math.abs(cmd.swing)>.06||cmd.bucket<-.06||
   (cmd.bucket>.06&&requested.y<old.y-.003&&next.tilt<.58);
  if(v.working&&!v.goal&&pressure){
   v.digCredit=Math.min(9,(v.digCredit??0)+dt*(isSandbox?78*Math.max(.12,Math.min(1,Math.max(Math.abs(cmd.boom),Math.abs(cmd.stick),Math.abs(cmd.swing),Math.abs(cmd.bucket)))):105));
   const limit=Math.floor(v.digCredit);
   if(limit){
    v.digCredit-=limit;
    const out=excavatorDig(earth,p,v.arm,next,{pressure:true,limit});
    if(out.gained||out.contact&&v.noticeTime<=0)digNotice(v,out);
   }
  }else v.digCredit=0;
  // Permit the portion of the motion that reaches the soil instead of
  // rejecting a whole frame and freezing the arm at a bank.
  const accepted=excavatorGroundStep(p,v.arm,next,earth.height),tip=excavatorTip(p,accepted,g.ground);
  const movingEdge=Math.hypot(tip.x-old.x,tip.y-old.y,tip.z-old.z)>.0001;
  const impact=v.working&&movingEdge&&sandboxTrees?sandboxTrees.hit(old.x,old.z,tip.x,tip.z,{radius:.45,force:100,minY:Math.min(old.y,tip.y)-.20,maxY:Math.max(old.y,tip.y)+.20,enabled:env.treePresent}):null;
  for(const p of impact?.felled??[])env.refreshAgriculture({x:p.i,z:p.j,width:1,depth:1});
  const logs=v.working&&movingEdge&&sandboxTrees&&!impact?.blocked?moveFallenLogs(old,tip):null;
  if(logs?.blocked){v.notice='Tronco preso. Empurre pelo outro lado.';v.noticeTime=1.4;}
  else if(logs?.moved){v.notice='Tronco deslocado · leve para fora da área.';v.noticeTime=1.4;}
  if(!impact?.blocked&&!logs?.blocked)v.arm=accepted;
  if(v.goal&&accepted!==next){
   if(v.working)v.goal=null;
   else v.arm=stepExcavatorArm(v.arm,{...v.arm,boom:v.arm.boom-dt*.78,tilt:Math.min(v.arm.tilt,.10)}).arm;
  }
 }
 v.visual.centerWorld(excCenter);const x=excCenter.x,y=excCenter.y,z=excCenter.z;
 drawAux(v,dt,0);v.visual.centerWorld(excCenter);
 const limit=n=>Math.max(-3.8,Math.min(3.8,n/Math.max(.013,dt)));
 excMotion.x=limit(excCenter.x-x);excMotion.y=limit(excCenter.y-y);excMotion.z=limit(excCenter.z-z);
 syncExc();applyTractorCamera(dt);
}
function backhoeSupport(v){
 const base=backhoeGround(v.pose,earth.height);
 const ground=heavyGround?.support('backhoe',v.pose,base)??base;
 return {...v.pose,...ground,wheelLift:ground.wheelLift??base.wheelLift,ground:ground.ground+v.joints.legs*.085,pitch:ground.pitch+v.joints.legs*.09};
}
function backhoeClear(p,previous=null){
 const parked=[['tractor',tractorPose],['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],['plane',planeState?.ground?planeState:null],['combine',lastManualCombine],...Object.entries(campAux).filter(([id])=>id!=='backhoe').map(([id,q])=>[id,q.pose])];
 return backhoeTerrainPassable(p,earth.height,previous)&&backhoeFits(p,(x,z,part)=>{
  if(part==='body'&&!heavyPointClear('backhoe',x,z))return false;
  if(part==='raised'){
   const i=world.idx(Math.round(x),Math.round(z));
   if(i<0||verts?.blocks(x,z,true)||baseAgroBlock(i)||sandboxTrees?.blocks(x,z,.12,env.treePresent,false)||sandboxTrees?.fallingBlocks(x,z,.12)||demolition?.blocks(x,z,.12,{rubble:false}))return false;
  }
  return !parked.some(([id,q])=>vehicleCovers(id,q,x,z,.12))&&!trailerOccupies(compactHaul?.trailer,x,z,.11)&&!compactRack?.ownOccupies(x,z)&&!largeRack?.ownOccupies(x,z);
 });
}
function parkBackhoe(anchor,old){
 const safe=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)&&backhoeClear(p);
 // Keep an old machine in its actual saved position even if its excavation
 // changed the surface; never teleport its cargo into a new excavation pit.
 let p=old&&[old.x,old.z,old.yaw].every(Number.isFinite)&&world.idx(Math.round(old.x),Math.round(old.z))>=0?{x:old.x,z:old.z,yaw:old.yaw}:null;
 for(let d=8;!p&&d<=35;d++)for(let z=-d;!p&&z<=d;z++)for(let x=-d;!p&&x<=d;x++){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){const q={x:Math.round(anchor.x+x),z:Math.round(anchor.z+z),yaw};if(safe(q)&&!verts?.yard(q.x,q.z,3)){p=q;break;}}
 }
 if(!p)return;
 const joints=backhoeState(old?.joints),v=campAux.backhoe={id:'backhoe',spec:BACKHOE,pose:p,joints,visual:createBackhoe(scene),controller:null,station:joints.legs>.01?'rear':'front',legTarget:joints.legs,credit:0,parking:false};
 drawAux(v,0,0);if(!v.visual.safeRear()){v.joints={...BACKHOE_PARK,lift:joints.lift,frontTilt:joints.frontTilt,legs:joints.legs};drawAux(v,0,0);}
}
function drawBackhoe(v,travel=0){
 v.pose.outriggers=v.joints.legs;v.visual.render(backhoeSupport(v),v.joints,travel,earth.height);
}
function syncBackhoe(note=''){
 const v=aux;if(v?.id!=='backhoe')return;
 const rear=v.station==='rear',legs=v.joints.legs,front=earth.backhoeFront.length,rearLoad=earth.backhoeRear.length;
 el('driveTouch').hidden=rear;earthJoystick.hidden=rear;el('excControls').hidden=!rear;
 el('backhoeMode').hidden=el('backhoeLegs').hidden=false;el('excScoop').hidden=false;el('auxTool').hidden=!rear;
 uiText(el('backhoeMode'),rear?'Voltar à pá frontal':'Operar retro');
 uiText(el('backhoeLegs'),v.legTarget?'Recolher estabilizadores':'Baixar estabilizadores');
 el('backhoeLegs').setAttribute('aria-pressed',String(!!v.legTarget));el('backhoeLegs').disabled=!rear;
 uiText(el('auxTool'),v.parking?'Recolhendo braço…':'Recolher braço traseiro');
 const load=rear?rearLoad:front,capacity=rear?BACKHOE_CAPACITY.backhoeRear:BACKHOE_CAPACITY.backhoeFront;
 uiText(el('loaderAmount'),Math.round(front/BACKHOE_CAPACITY.backhoeFront*100)+'%');
 uiText(el('excScoop'),'Recolher terra · '+Math.round(load/capacity*100)+'%');
 el('excScoop').disabled=load>=capacity;
 uiText(el('operationInfo'),note||(rear?(((legs>=.99?'Estabilizadores apoiados':v.legTarget?'Baixando estabilizadores':v.legNotice||'Estabilizadores recolhidos — braço ativo')+' · '+Math.round(rearLoad/BACKHOE_CAPACITY.backhoeRear*100)+'%')):'Pá frontal · '+Math.round(front/BACKHOE_CAPACITY.backhoeFront*100)+'% · ↑ levantar · → despejar'));
}
function backhoeCanDeploy(v){
 const base=earth.height(v.pose.x,v.pose.z);
 for(const s of [-1,1]){const q=localToMap(v.pose,s*1.36,-1.58);
  if(!heavyPointClear('backhoe',q.x,q.z,.21)||fleetTargets('backhoe').some(t=>t.contains(q.x,q.z))||Math.abs(earth.height(q.x,q.z)-base)>.47)return false;
 }
 return true;
}
function deployBackhoe(v){
 v.legTarget=backhoeCanDeploy(v)?1:0;
 v.legNotice=v.legTarget?'':'Sem apoio para os pés — braço ativo';
}
function backhoeLegs(){
 const v=aux;if(v?.id!=='backhoe'||v.station!=='rear')return;
 if(v.legTarget){if(!rearTransport(v.joints)){syncBackhoe('Recolha o braço traseiro primeiro.');return;}v.legTarget=0;v.legNotice='';}
 else deployBackhoe(v);
 // Changing the support posture must not reset an independently held arm.
 syncBackhoe();
}
function switchBackhoe(){
 const v=aux;if(v?.id!=='backhoe')return;
 if(Math.abs(v.pose.speed??0)>.1){syncBackhoe('Pare completamente antes de trocar de posição.');return;}
 if(v.station==='rear'){
  if(!rearTransport(v.joints)||v.joints.legs>.001||v.legTarget){syncBackhoe('Recolha o braço e os estabilizadores antes de dirigir.');return;}
  v.station='front';
 }else{v.station='rear';v.pose.speed=0;deployBackhoe(v);}
 drivingTouch.reset();loaderTouch.reset();resetExcInputs();keys.clear();loaderKeys.clear();v.credit=0;v.parking=false;setQuickMenu(false);syncBackhoe();applyTractorCamera(.016,true);save();
}
function backhoeCut(v,before,after,limit){
 const type=v.station==='rear'?'backhoeRear':'backhoeFront';
 return collectSoil(earth,before,after,{excavator:type,limit,margin:.19,ignore:(x,z)=>protectBackhoe(v.pose,x,z,v.joints.legs)}).gained;
}
function scoopBackhoe(v){
 if(v?.id!=='backhoe')return;
 const e=v.visual.edge(v.station);const n=backhoeCut(v,e,e,12);
 if(n)save();syncBackhoe(n?'Terra recolhida.':'Encoste os dentes no solo e mova a concha.');
}
function driveBackhoe(v,dt,dirs){
 const rear=v.station==='rear';const a=v.joints;
 const before=v.visual.edge(v.station);
 const oldGap=excavatorContactGap(before,earth.height);
 const toward=(a,b,n)=>a+Math.sign(b-a)*Math.min(n,Math.abs(b-a));
 let n={...a,legs:toward(a.legs,v.legTarget,dt*.75)},pressure=false,opening=false,travel=0,force=0,transporting=false;
 if(rear){
  const cmd=excavatorArmCommands(excLeft.state,excRight.state,dirs,loaderKeys,excPrefs);
  if(Object.values(cmd).some(x=>Math.abs(x)>.04))v.parking=false;
  if(v.parking){
   for(const k of ['boom','stick','tilt','swing'])n[k]=toward(a[k],BACKHOE_PARK[k],dt*.75);
   if(rearTransport(n)){n={...BACKHOE_PARK,lift:a.lift,frontTilt:a.frontTilt,legs:n.legs};v.parking=false;}
  }else{
   n={...backhoeCommand(a,dt,cmd,'rear'),legs:n.legs};
   pressure=cmd.boom<-.04||Math.abs(cmd.stick)>.04||Math.abs(cmd.swing)>.04||cmd.bucket<-.04;
   opening=cmd.bucket>.04&&n.tilt>.58;force=Math.max(Math.abs(cmd.boom),Math.abs(cmd.stick),Math.abs(cmd.swing),Math.abs(cmd.bucket));
  }
 }else if(!rear){
  const s=loaderTouch.state,cmd={lift:s.held?s.forward:Number(loaderKeys.has('KeyI'))-Number(loaderKeys.has('KeyK')),tip:s.held?s.x:Number(loaderKeys.has('KeyL'))-Number(loaderKeys.has('KeyJ'))};
  n={...backhoeCommand(a,dt,cmd,'front'),legs:n.legs};
  const {throttle,turn}=vehicleAxes(dirs,drivingTouch.state);
  transporting=Math.abs(throttle)>.02&&Math.abs(cmd.lift)+Math.abs(cmd.tip)<.04&&a.lift<.29;
  travel=v.controller.update(dt,a.legs>.001||!rearTransport(a)?0:oldGap<.10?Math.sign(throttle)*Math.min(.48,Math.abs(throttle)):throttle,turn);
  v.pose=v.controller.pose;
  pressure=!transporting&&(travel>.002||cmd.lift<-.04||cmd.tip<-.04);force=Math.max(Math.abs(cmd.lift),Math.abs(cmd.tip),Math.abs(throttle));
  opening=cmd.tip>.04&&n.frontTilt>.55;
 }
 v.joints=n;drawBackhoe(v,travel);
 if(rear&&!v.visual.safeRear()){
  // Allow axes independently to back away from a collision.
  v.joints={...a,legs:n.legs};
  for(const k of ['boom','stick','tilt','swing']){
   const old=v.joints[k];v.joints[k]=n[k];drawBackhoe(v);
   if(!v.visual.safeRear())v.joints[k]=old;
  }drawBackhoe(v);
 }
 let after=v.visual.edge(v.station);
 // Transport pose keeps the raised loader clear as the front wheels climb
 // a bank; do not excavate merely because an elevated bucket crosses it.
 if(transporting&&excavatorContactGap(after,earth.height)<.16){v.joints.lift=Math.max(-.78,v.joints.lift-dt*1.25);drawBackhoe(v);after=v.visual.edge(v.station);}
 // Steel at the cutting edge reacts to world contacts as well as soil.
 if(sandboxTrees&&before.some((q,i)=>q.distanceTo(after[i])>.012)){
  let blocked=false;
  for(const i of [0,6,12]){
   const from=before[i],to=after[i];
   if(from.distanceTo(to)<.012)continue;
   const hit=sandboxTrees.hit(from.x,from.z,to.x,to.z,{radius:.17,force:100,minY:Math.min(from.y,to.y)-.12,maxY:Math.max(from.y,to.y)+.20,enabled:env.treePresent});
   for(const f of hit.felled)env.refreshAgriculture({x:f.i,z:f.j,width:1,depth:1});
   blocked||=hit.blocked||!!demolition?.blocks(to.x,to.z,.12,{rubble:false})||fleetTargets('backhoe').some(t=>t.contains(to.x,to.z)&&to.y<earth.height(to.x,to.z)+1.8);
  }
  if(blocked&&rear){v.joints={...a,legs:v.joints.legs};drawBackhoe(v);after=v.visual.edge(v.station);pressure=false;}
 }
 if(pressure&&!opening&&!v.parking){
  v.credit=Math.min(9,v.credit+dt*68*(rear&&n.legs<.99?.65:1)*Math.max(.12,Math.min(1,force)));const limit=Math.floor(v.credit);
  if(limit){v.credit-=limit;backhoeCut(v,before,after,limit);}
 }else v.credit=0;
 // Soil is support, not something the steel can pass through. Limit the
 // motion to the remaining surface after the swept cutter removes soil.
 const target={...v.joints};
 const gap=()=>excavatorContactGap(v.visual.edge(v.station),earth.height);
 if(gap()<Math.min(-.13,oldGap)-.002){
  const keys=rear?['boom','stick','tilt','swing']:['lift','frontTilt'];let lo=0,hi=1;
  for(let i=0;i<8;i++){const t=(lo+hi)/2;for(const k of keys)v.joints[k]=a[k]+(target[k]-a[k])*t;drawBackhoe(v);
   if(gap()>=Math.min(-.13,oldGap)-.002&&(!rear||v.visual.safeRear()))lo=t;else hi=t;
  }
  for(const k of keys)v.joints[k]=a[k]+(target[k]-a[k])*lo;drawBackhoe(v);
 }
 syncBackhoe();applyTractorCamera(dt);
}

// Park this high-clearance walker outside the existing sheds. No
// implement, terrain treatment or production action is attached to it.
// Ambient grass, bushes, stones and the terrain's decorative mesh do
// not participate in MECA movement. Feet use the actual edited soil,
// plus the top of a settled trunk or fragment, even below water.
let mecaSupportTargets=null;
const mecaSupportRay=new T.Raycaster(),mecaSupportOrigin=new T.Vector3(),mecaSupportDown=new T.Vector3(0,-1,0);
function mecaSurface(x,z){
 let h=earth.height(x,z);if(!isSandbox)return h;
 for(const q of env?.movedStoneObstacles(x,z,.55)??[])h=Math.max(h,logTop(q,x,z));
 for(const q of sandboxTrees?.wheelObstacles(x,z,.55)??[])if(!q.hullOnly)h=Math.max(h,logTop(q,x,z));
 for(const q of demolition?.rubbleObstacles(x,z,.55)??[])if(q.rest)h=Math.max(h,rubbleTop(q,x,z));
 // A parked machine or an implement is a possible support surface, not
 // an invisible wall. Raycast only nearby actual visible geometry.
 for(const t of mecaSupportTargets??fleetTargets('meca')){
  if(!t.root.visible||!t.contains(x,z))continue;
  t.root.updateWorldMatrix(true,true);mecaSupportRay.set(mecaSupportOrigin.set(x,h+12,z),mecaSupportDown);
  for(const hit of mecaSupportRay.intersectObject(t.root,true)){
   let visible=true;for(let n=hit.object;n;n=n.parent){if(!n.visible){visible=false;break;}if(n===t.root)break;}
   if(visible&&hit.point.y>h){h=hit.point.y;break;}
  }
 }
 return h;
}
// Count actual footprint contacts instead of turning any existing overlap
// into a permanent lock. Old saves may place the MECA across a cell that
// became occupied since it was parked. Only allow a non-increasing overlap
// while escaping; coming from clear ground still requires clear ground.
function mecaHardContact(x,z){
 const i=world.idx(Math.round(x),Math.round(z));
 return i<0||baseAgroBlock(i)||verts?.blocks(x,z,true)||
  campHome&&houseBlocks(campHome,x,z,true)||!!demolition?.blocks(x,z,.20,{rubble:false});
}
function mecaContactCount(p,visit=null){
 let count=0;
 const valid=mecaFits(p,(x,z,u,v)=>{count+=+(visit?visit(x,z,u,v):mecaHardContact(x,z));return true;},earth.height);
 return valid?count:Infinity;
}
function mecaClear(p,previous=null){
 // A new park point must have the entire footprint free.
 if(world.idx(Math.round(p.x),Math.round(p.z))<0||!Number.isFinite(earth.height(p.x,p.z)))return false;
 if(!previous){
  const parked=[['tractor',tractorPose],['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],['plane',planeState?.ground?planeState:null],['combine',lastManualCombine],...Object.entries(campAux).filter(([id])=>id!=='meca').map(([id,v])=>[id,v.pose])];
  return mecaFits(p,(x,z)=>!mecaHardContact(x,z)&&
   !sandboxTrees?.blocks(x,z,.18,env.treePresent)&&!parked.some(([id,q])=>vehicleCovers(id,q,x,z,.23))&&
   !trailerOccupies(compactHaul?.trailer,x,z,.18)&&!compactRack?.ownOccupies(x,z)&&!largeRack?.ownOccupies(x,z),earth.height);
 }
 const destroyed=new Set();
 const after=mecaContactCount(p,(x,z,u,v)=>{
  if(demolition?.blocks(x,z,.20,{rubble:false})){
   const a=mecaAt(previous,u,v),r=demolition.hit(a,{x,z},18,.31,{climbLimit:1.1});
   for(const id of r.destroyed)destroyed.add(id);
  }
  return mecaHardContact(x,z);
 });
 for(const id of destroyed){
  const o=demolition.objects.get(id),b=o.bounds;env.refreshAgriculture({x:b.x0-2,z:b.z0-2,width:b.x1-b.x0+4,depth:b.z1-b.z0+4});
 }
 if(destroyed.size)save();
 return Number.isFinite(after)&&(after===0||after<=mecaContactCount(previous));
}
// A jump can leave a pre-existing overlap instead of losing forward travel
// on its first frame. Keep the same map center bounds and contact rules.
function mecaAirClear(p,old,y){
 if(world.idx(Math.round(p.x),Math.round(p.z))<0||!Number.isFinite(earth.height(p.x,p.z)))return false;
 const after=mecaContactCount(p);
 const free=Number.isFinite(after)&&(after===0||after<=mecaContactCount(old));
 if(free&&y<=earth.height(p.x,p.z)+1.15)fellVehicleTrees('meca',old,p);
 return free;
}
// The grip carries actual registered entities, never copies inventory.
const mecaGripPoint=new T.Vector3(),mecaGripOrigin=new T.Vector3(),mecaGripBox=new T.Box3();
function mecaGripCandidates(v,p){
 const a=[],r=MECA_GRIP.reach+2.2;
 for(const q of sandboxTrees.query(p.x,p.z,r)){
  if(q.held||q.age<1.15)continue;
  const y=earth.height(q.x,q.z)+.18*q.sx,tip={x:q.x+Math.sin(q.yaw)*q.length,z:q.z+Math.cos(q.yaw)*q.length};
  const point=nearestSegmentPoint(p,{x:q.x,y,z:q.z},{...tip,y:earth.height(tip.x,tip.z)+.18*q.sx});
  a.push({kind:'tree',id:q.id,point,q,aperture:Math.max(.01,Math.min(.30,(2*q.r-.15)/1.65))});
 }
 for(let z=Math.floor(p.z-r);z<=Math.ceil(p.z+r);z++)for(let x=Math.floor(p.x-r);x<=Math.ceil(p.x+r);x++){
  const q=sandboxTrees.standing.get(world.idx(x,z));if(!q||sandboxTrees.isFallen(q.id)||!env.treePresent(q))continue;
  const y=earth.height(q.x,q.z),point=nearestSegmentPoint(p,{x:q.x,y:y+.2,z:q.z},{x:q.x,y:y+q.sy*.74,z:q.z});
  a.push({kind:'tree',id:q.id,point,q,aperture:Math.max(.01,Math.min(.30,(2*q.r-.15)/1.65))});
 }
 for(const q of env.nearbyStones(p.x,p.z,r))a.push({kind:'stone',id:q.id,point:q,q,aperture:Math.min(.65,q.sx*.85)});
 for(const t of fleetTargets('meca'))if(MECA_GRIP.lightVehicles.includes(t.id)&&t.root.visible&&Math.abs(t.pose.speed??0)<.05&&Math.hypot(p.x-t.pose.x,p.z-t.pose.z)<r){
  t.root.updateWorldMatrix(true,true);mecaGripBox.setFromObject(t.root);
  const b=mecaGripBox;const point={x:(b.min.x+b.max.x)*.5,y:b.max.y-.15,z:(b.min.z+b.max.z)*.5};
  a.push({kind:'vehicle',id:t.id,point,q:t,aperture:t.id==='utv'?.58:.25});
 }
 return a;
}
function captureMecaGrip(v,p){
 const pick=closestGrip(p,mecaGripCandidates(v,p));
 if(!pick)return false;
 let node,record=null;
 if(pick.kind==='tree'){
  record=sandboxTrees.take(pick.id,v.pose.yaw);if(!record)return false;
  node=env.treeCarryModel(record.q,record.upright);env.refreshAgriculture({x:record.q.i-1,z:record.q.j-1,width:3,depth:3});
 }else if(pick.kind==='stone')node=env.takeStone(pick.id);
 else node=pick.q.root;
 if(!node)return false;
 node.updateWorldMatrix(true,true);node.getWorldPosition(mecaGripOrigin);
 // Keep the actual selected surface in the center of the jaws, not
 // the arbitrary offset at which the proximity search found it.
 const offset=mecaGripOrigin.clone().sub(new T.Vector3(pick.point.x,pick.point.y,pick.point.z));
 const envelope=mecaGripBox.setFromObject(node);const bounds={min:envelope.min.clone().sub(mecaGripOrigin),max:envelope.max.clone().sub(mecaGripOrigin)};
 const h={...pick,node,record,offset,bounds,baseBounds:{min:bounds.min.clone(),max:bounds.max.clone()},initialGripQ:v.visual.claw.grip.getWorldQuaternion(new T.Quaternion()),initialCargoQ:node.getWorldQuaternion(new T.Quaternion()),origin:mecaGripOrigin.clone(),yaw:pick.kind==='vehicle'?pick.q.pose.yaw:pick.kind==='tree'?record.q.yaw:0,drop:false,vy:0,settle:.22};
 v.grip.capture(h);save();return true;
}
function gripName(h){return h.kind==='tree'?'Árvore':h.kind==='stone'?'Pedra':h.q.name;}
function gripFree(v,h,x,z){
 const i=world.idx(Math.round(x),Math.round(z));if(i<0||baseAgroBlock(i)||verts?.blocks(x,z,true)||demolition?.blocks(x,z,.22,{rubble:false}))return false;
 const others=fleetTargets(h.kind==='vehicle'?h.id:null).filter(o=>o.id!=='meca');
 const soles=v.controller.frame().feet;
 const footBlocked=(x,z)=>soles.some(f=>{const dx=x-f.x,dz=z-f.z,c=Math.cos(f.yaw),s=Math.sin(f.yaw);return Math.abs(dx*c-dz*s)<.48&&Math.abs(dx*s+dz*c)<.66;});
 if(h.kind==='vehicle'){
  const [w,f,t]=VEHICLE_BODY[h.id],c=Math.cos(h.yaw),s=Math.sin(h.yaw),ground=earth.height(x,z);
  for(let u=-w;u<=w+.001;u+=w/2)for(let a=-t;a<=f+.001;a+=(f+t)/5){
   const xx=x+u*c+a*s,zz=z-u*s+a*c;
   if(world.idx(Math.round(xx),Math.round(zz))<0||!canWalk(xx,zz)||Math.abs(earth.height(xx,zz)-ground)>.65||footBlocked(xx,zz)||others.some(o=>o.contains(xx,zz)))return false;
  }
 }else if(h.kind==='tree'&&!h.record.upright){
  const q=h.record.q;
  for(let d=0;d<=q.length;d+=.3){const xx=x+Math.sin(h.yaw)*d,zz=z+Math.cos(h.yaw)*d;if(world.idx(Math.round(xx),Math.round(zz))<0||demolition?.blocks(xx,zz,.14,{rubble:false}))return false;}
 }
 return true;
}
function cargoAllowed(h,p){
 const b=h.bounds;if(!b)return true;
 const x0=p.x+b.min.x,x1=p.x+b.max.x,z0=p.z+b.min.z,z1=p.z+b.max.z,y0=p.y+b.min.y,y1=p.y+b.max.y;
 if(x0<-.5||z0<-.5||x1>world.W-.5||z1>world.H-.5)return false;
 for(const o of demolition?.objects.values()??[]){
  if(o.destroyed||o.bounds.x0>x1||o.bounds.x1<x0||o.bounds.z0>z1||o.bounds.z1<z0)continue;
  if(o.parts.some(q=>q.x0<x1&&q.x1>x0&&q.z0<z1&&q.z1>z0&&q.y0<y1&&q.y1>y0))return false;
 }
 return true;
}
function cargoMoveAllowed(v,next,old){
 const h=v.grip?.held;if(!h||h.drop)return true;
 h.node.getWorldPosition(mecaGripOrigin);
 const p=mecaGripOrigin.clone().add(new T.Vector3(next.x-old.x,0,next.z-old.z));
 return cargoAllowed(h,p)||!cargoAllowed(h,mecaGripOrigin);
}
function setGripWorld(h,p){if(h.node.parent){h.node.parent.updateWorldMatrix(true,false);h.node.position.copy(h.node.parent.worldToLocal(p.clone()));}else h.node.position.copy(p);h.node.updateMatrixWorld(true);}
function gripTarget(v,h){
 const joint=v.visual.claw.grip;const delta=joint.getWorldQuaternion(new T.Quaternion()).multiply(h.initialGripQ.clone().invert());
 const position=joint.getWorldPosition(new T.Vector3()).add(h.offset.clone().applyQuaternion(delta));
 const orientation=delta.clone().multiply(h.initialCargoQ);
 // A conservative rotated envelope for blocking against actual structures.
 const bounds={min:new T.Vector3(Infinity,Infinity,Infinity),max:new T.Vector3(-Infinity,-Infinity,-Infinity)},b=h.baseBounds;
 for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){
  const corner=new T.Vector3(x,y,z).applyQuaternion(delta);bounds.min.min(corner);bounds.max.max(corner);
 }
 return {position,orientation,bounds};
}
function setGripRotation(h,q){
 if(h.node.parent){const inverse=h.node.parent.getWorldQuaternion(new T.Quaternion()).invert();h.node.quaternion.copy(inverse.multiply(q));}
 else h.node.quaternion.copy(q);
 h.node.updateMatrixWorld(true);
}
function releaseGripYaw(h){
 if(h.kind==='stone')return 0;
 const axis=h.kind==='tree'&&!h.record.upright?new T.Vector3(0,1,0):new T.Vector3(0,0,1);
 axis.applyQuaternion(h.node.getWorldQuaternion(new T.Quaternion()));
 return Math.hypot(axis.x,axis.z)>.05?Math.atan2(axis.x,axis.z):h.yaw;
}
function gripFloor(h,x,z){return earth.height(x,z)+(h.kind==='stone'?h.q.sy:h.kind==='tree'&&!h.record.upright?.18*h.record.q.sx:0);}
function tickMecaGrip(v,dt){
 const g=v.grip;if(!g?.equipped)return;
 v.visual.claw.grip.getWorldPosition(mecaGripPoint);
 if(!g.held&&g.target===0&&g.opening>.001&&g.opening<=.82)captureMecaGrip(v,mecaGripPoint);
 const h=g.held;if(!h)return;
 if(g.target===1&&!h.drop&&g.opening>.72){
  h.node.getWorldPosition(mecaGripOrigin);
  const x=mecaGripOrigin.x,z=mecaGripOrigin.z;
  if(gripFree(v,{...h,yaw:releaseGripYaw(h)},x,z)){h.drop=true;h.dropAt=mecaGripOrigin.clone();h.vy=0;h.yaw=releaseGripYaw(h);h.dropQ=new T.Quaternion().setFromEuler(new T.Euler(h.kind==='tree'&&!h.record.upright?Math.PI/2:0,h.yaw,0,'YXZ'));}
  else{g.toggle();v.gripNoticeUntil=last+1800;uiText(el('operationInfo'),'Mova a carga para um local livre antes de soltar.');}
 }
 if(h.drop){
  const p=h.dropAt,ground=gripFloor(h,p.x,p.z);h.vy-=9.8*dt;p.y=Math.max(ground,p.y+h.vy*dt);setGripWorld(h,p);const q=h.node.getWorldQuaternion(new T.Quaternion());q.slerp(h.dropQ,p.y<=ground+1e-6?1:Math.min(1,dt*6));setGripRotation(h,q);
  if(p.y<=ground+1e-6){
   if(h.kind==='tree'){sandboxTrees.drop(h.id,p.x,p.z,h.yaw,h.record.upright);h.node.removeFromParent();h.node.children[0]?.dispose();}
   else if(h.kind==='stone')env.dropStone(h.id,p.x,p.z);
   else moveParkedVehicle(h.id,{x:p.x,z:p.z,yaw:h.yaw});
   g.release();save();
  }
  return;
 }
 const target=gripTarget(v,h),goal=target.position,floor=Math.max(gripFloor(h,goal.x,goal.z),earth.height(goal.x,goal.z)-target.bounds.min.y);
 // Restrict the cargo to the ground and map boundary; hold if a solid is
 // in the way. The arm remains controllable so the player can lift away.
 if(world.idx(Math.round(goal.x),Math.round(goal.z))<0)return;
 goal.y=Math.max(goal.y,floor);
 if(h.settle>0){h.node.getWorldPosition(mecaGripOrigin);const alpha=Math.min(1,dt/Math.max(dt,h.settle));goal.lerpVectors(mecaGripOrigin,goal,alpha);h.settle=Math.max(0,h.settle-dt);}
 h.bounds=target.bounds;setGripWorld(h,goal);setGripRotation(h,target.orientation);
}
// Forestry contact: test the actual exposed disc against standing trunk
// segments around its world position. No structure, vehicle or foliage hit.
const sawCenter=new T.Vector3(),sawA=new T.Vector3(),sawB=new T.Vector3(),sawHitPoint=new T.Vector3(),sawInverse=new T.Matrix4();
function tickMecaSaw(v,dt){
 const saw=v.grip.saw,model=v.visual.saw;
 if(!isSandbox||v.grip.attachment!=='saw'||!saw.active||saw.speed<.72||v.controller.jumping){saw.contact(null,dt);model.chips(null,dt);return;}
 model.disc.updateWorldMatrix(true,false);model.disc.getWorldPosition(sawCenter);sawInverse.copy(model.disc.matrixWorld).invert();
 const r=MECA_SAW.radius+.45;let target=null,hit=null;
 for(let z=Math.floor(sawCenter.z-r);z<=Math.ceil(sawCenter.z+r);z++)for(let x=Math.floor(sawCenter.x-r);x<=Math.ceil(sawCenter.x+r);x++){
  const q=sandboxTrees.standing.get(world.idx(x,z));if(!q||sandboxTrees.isFallen(q.id)||!env.treePresent(q))continue;
  const y=earth.height(q.x,q.z);
  sawA.set(q.x,y+.08,q.z).applyMatrix4(sawInverse);sawB.set(q.x,y+Math.max(.12,q.sy*.85),q.z).applyMatrix4(sawInverse);
  const c=sawContact(sawA,sawB,q.r);
  if(c&&(!hit||c.score<hit.score)){hit=c;target=q;}
 }
 if(!target){saw.contact(null,dt);model.chips(null,dt);return;}
 model.disc.localToWorld(sawHitPoint.set(hit.x,hit.y,hit.z));model.chips(sawHitPoint,dt,perfMode==='economy');
 let cut=false;for(let left=dt;left>1e-8&&!cut;){const d=Math.min(.05,left);left-=d;cut=saw.contact(target.id,d);}
 if(cut){
  const yaw=Math.atan2(target.x-sawCenter.x,target.z-sawCenter.z);
  if(sandboxTrees.cut(target.id,yaw,env.treePresent)){env.refreshAgriculture({x:target.i,z:target.j,width:1,depth:1});save();}
 }
}
// Sandbox-only fictional map cleanup. Logical destruction follows the
// visible swept effect; untouched cells and the other game mode never change.
function toggleMecaVortexEquip(){
 const v=aux;if(!isSandbox||saveLocked||v?.id!=='meca'||v.controller.jumping||v.grip.held||v.grip.vortex.busy)return;
 v.grip.equipVortex(v.grip.attachment!=='vortex');drawAux(v,0,0);syncMeca();setQuickMenu(false);save();
}
function beginMecaVortex(v){
 if(!isSandbox||saveLocked||vortexFlight||v.grip.attachment!=='vortex'||v.controller.jumping)return;
 if(v.grip.vortex.begin()){drivingTouch.reset();mecaLeft.reset();mecaRight.reset();keys.clear();v.controller.stop();syncMeca();}
}
function launchMecaVortex(v){
 if(!isSandbox||saveLocked||v.grip.attachment!=='vortex')return;
 v.visual.vortex.mouth.getWorldPosition(vortexPoint);
 const origin={x:Math.max(0,Math.min(world.W-1,vortexPoint.x)),z:Math.max(0,Math.min(world.H-1,vortexPoint.z))};
 vortexFlight=createVortexFlight(origin,v.pose.yaw,world.W,world.H);
 vortexView??=createVortexView(scene);vortexSaveTimer=0;vortexDirty=false;
}
// Shared cleanup for fictional Sandbox effects. Actual saved entities,
// collisions and their visuals stay synchronized; normal Career is untouched.
function clearMecaEffect(cells,contact,search,extent){
 if(!isSandbox||saveLocked)return false;
 const bins=new Map();let changed=false,crop=false,logisticsDirty=false,vehiclesChanged=false;
 const mark=(x,z)=>{const k=Math.floor(x/16)+':'+Math.floor(z/16);if(!bins.has(k))bins.set(k,{x:Math.floor(x/16)*16-1,z:Math.floor(z/16)*16-1,width:18,depth:18});};
 for(const p of cells){
  if(env.eraseScenery(p.id)){changed=true;mark(p.x,p.z);}
  const tree=sandboxTrees.standing.get(p.id);
  if(tree&&!sandboxTrees.isFallen(tree.id)&&contact(tree.x,tree.z,tree.r)&&sandboxTrees.erase(tree.id)){changed=true;mark(tree.i,tree.j);}
  if(farm.disturb(p.x,p.z)){changed=crop=true;}
  for(const o of demolition.eraseAt(p.x,p.z,.55)){changed=true;const b=o.bounds;env.refreshAgriculture({x:b.x0-2,z:b.z0-2,width:b.x1-b.x0+4,depth:b.z1-b.z0+4});}
  if(logistics?.exists(p.id)){const r=logistics.remove(p.id,null,true);if(r.ok){changed=logisticsDirty=true;for(const i of r.used){const q=world.coords(i);mark(q.x,q.z);}}}
 }
 // A moved trunk or rock can be far away from its original map cell.
 for(const q of sandboxTrees.query(search.x,search.z,extent+5)){
  const len=q.length??0,n=Math.max(1,Math.ceil(len/.5));
  let hit=false;for(let j=0;j<=n;j++){const t=j/n;if(contact(q.x+Math.sin(q.yaw)*len*t,q.z+Math.cos(q.yaw)*len*t,q.r)){hit=true;break;}}
  if(hit&&sandboxTrees.erase(q.id)){changed=true;mark(q.i,q.j);if(towing.cable?.target.id==='log:'+q.id)releaseTow();}
 }
 for(const q of env.nearbyStones(search.x,search.z,extent+2))if(contact(q.x,q.z)&&env.eraseScenery(q.id,true)){changed=true;mark(q.i,q.j);}
 // Keep destroyed machines recoverable only through the existing Sandbox repair menu.
 for(const t of fleetTargets('meca')){
  if(!t.root.visible||t.id.includes(':')||t.id==='loader')continue;
  if(!contact(t.pose.x,t.pose.z)&&!cells.some(p=>t.contains(p.x,p.z)))continue;
  if(fleetDamage.erase(t.id)){t.onBreak?.();vehiclesChanged=changed=true;if(towing.cable?.target.id===t.id)releaseTow();}
 }
 for(const r of bins.values())env.refreshAgriculture(r);
 if(crop)refresh();
 if(logisticsDirty)logisticsView.sync();
 if(vehiclesChanged)syncFleetDamage();
 return changed;
}
function tickVortex(dt){
 if(!isSandbox||!vortexFlight||saveLocked)return;
 const f=vortexFlight,s=f.step(dt);if(!s)return;
 const changed=clearMecaEffect(sweptCells(s.a,s.b,world.W,world.H),
  (x,z,pad=0)=>pointDistance(x,z,s.a,s.b)<=VORTEX.radius+pad,s.b,VORTEX.radius);
 vortexView.show(s.b,f.yaw,earth.height(s.b.x,s.b.z)+VORTEX.radius*.75,dt);
 vortexDirty||=changed;vortexSaveTimer+=dt;
 if(vortexDirty&&(vortexSaveTimer>=.9||s.done)){save();vortexDirty=false;vortexSaveTimer=0;}
 if(s.done){vortexFlight=null;vortexView.hide();}
}
function toggleMecaEtherEquip(){
 const v=aux;if(!isSandbox||saveLocked||v?.id!=='meca'||v.controller.jumping||v.grip.vortex.busy)return;
 if(v.grip.equipEther(!v.grip.etherEquipped)){drawAux(v,0,0);syncMeca();setQuickMenu(false);save();}
}
function activateMecaEther(){
 const v=aux;if(!isSandbox||saveLocked||panel.open||v?.id!=='meca'||!v.grip.etherEquipped||v.controller.jumping||fleetDamage?.broken('meca'))return;
 if(v.grip.ether.begin()){syncMeca();setQuickMenu(false);}
}
function toggleMecaFireEquip(){
 const v=aux;if(!isSandbox||saveLocked||v?.id!=='meca'||v.controller.jumping||v.grip.held||v.grip.vortex.busy)return;
 v.grip.equipFire(v.grip.attachment!=='fire');drawAux(v,0,0);syncMeca();setQuickMenu(false);save();
}
function beginMecaFire(v){
 if(!isSandbox||saveLocked||fireRing||v.grip.attachment!=='fire'||v.controller.jumping||panel.open)return;
 if(v.controller.requestJump('fire')){drivingTouch.reset();mecaLeft.reset();mecaRight.reset();keys.clear();setQuickMenu(false);syncMeca();}
}
function launchMecaFire(v,impact){
 if(!isSandbox||saveLocked||v.grip.attachment!=='fire'||!impact||fireRing)return;
 fireRing=createFireRing(impact,world.W,world.H);if(!fireRing)return;
 fireView??=createFireRingView(scene);fireView.begin(fireRing.origin,earth.height);fireSaveTimer=0;fireDirty=false;fireCraterPending=true;
}
function tickFire(dt){
 if(!isSandbox||!fireRing||saveLocked)return;
 const f=fireRing,s=f.step(dt);if(!s)return;
 fireDirty=clearMecaEffect(s.cells,s.contact,f.origin,s.radius)||fireDirty;
 // Leave an editable shallow bowl only once the near scenery has been cleared.
 if(fireCraterPending&&s.radius>=FIRE_RING.craterRadius+2){
  fireCraterPending=false;fireDirty=earth.fireCrater(f.origin.x,f.origin.z,FIRE_RING.craterRadius)>0||fireDirty;
 }
 fireView.show(s.radius,earth.height,dt);fireSaveTimer+=dt;
 if(fireDirty&&(fireSaveTimer>=.9||s.done)){save();fireDirty=false;fireSaveTimer=0;}
 if(s.done){fireRing=null;fireView.hide();}
}
function toggleMecaSawEquip(){
 const v=aux;if(v?.id!=='meca'||v.controller.jumping||v.grip.held||v.grip.vortex.busy)return;
 v.grip.equipSaw(v.grip.attachment!=='saw');drawAux(v,0,0);syncMeca();setQuickMenu(false);save();
}
function toggleMecaEquip(){
 const v=aux;if(v?.id!=='meca'||v.controller.jumping||v.grip.held||v.grip.vortex.busy)return;
 v.grip.equip(!v.grip.equipped);drawAux(v,0,0);syncMeca();setQuickMenu(false);save();
}
function toggleMecaGrip(){
 const v=aux;if(v?.id!=='meca'||v.controller.jumping||v.grip.held?.drop)return;
 if(v.grip.attachment==='fire'){beginMecaFire(v);return;}
 if(v.grip.attachment==='vortex'){beginMecaVortex(v);return;}
 if(v.grip.attachment==='saw'){v.grip.saw.toggle();syncMeca();return;}if(!v.grip.equipped)return;
 // Before opening, require ground space for the actual payload.
 if(v.grip.held&&v.grip.target===0){
  const h=v.grip.held;h.node.getWorldPosition(mecaGripOrigin);
  if(!gripFree(v,{...h,yaw:releaseGripYaw(h)},mecaGripOrigin.x,mecaGripOrigin.z)){v.gripNoticeUntil=last+1800;exitNotice='Posicione a carga em um espaço livre.';exitNoticeUntil=last+2500;syncMeca();return;}
 }
 v.grip.toggle();syncMeca();
}
function mecaJump(){
 if(aux?.id!=='meca'||panel.open||fleetDamage?.broken('meca')||aux.grip?.held||aux.grip.vortex.busy)return;
 if(aux.controller.requestJump()){drivingTouch.reset();keys.clear();setQuickMenu(false);syncMeca();}
}
function parkMeca(anchor,old){
 let p=old&&[old.x,old.z,old.yaw].every(Number.isFinite)&&world.idx(Math.round(old.x),Math.round(old.z))>=0?{x:old.x,z:old.z,yaw:old.yaw}:null;
 for(let d=7;!p&&d<=46;d++)for(let z=-d;!p&&z<=d;z++)for(let x=-d;!p&&x<=d;x++){
  if(Math.max(Math.abs(x),Math.abs(z))!==d)continue;
  const q={x:Math.round(anchor.x+x),z:Math.round(anchor.z+z),yaw:0};if(!verts?.yard(q.x,q.z,3)&&mecaClear(q))p=q;
 }
 if(!p)return false;
 const v=campAux.meca={id:'meca',spec:MECA,pose:p,visual:createMeca(scene),grip:createMecaArms(old?.grip,isSandbox),controller:createMecaDrive(p,mecaClear,mecaSurface,mecaAirClear)};
 v.pose=v.controller.pose;drawAux(v,0,0);return true;
}
function syncMeca(){
 const v=aux;if(v?.id!=='meca')return;
 const f=v.controller.frame();
 const energy=v.grip.vortex,energyTool=v.grip.attachment==='vortex',fireTool=v.grip.attachment==='fire',ether=v.grip.ether,etherOn=v.grip.etherEquipped;
 const phase=f.jumpKind==='fire'?(f.jump==='charge'?'JFB · CARREGANDO':f.jump==='air'?'JFB · EM VOO':'JFB · IMPACTO'):energy.busy?(energy.phase==='charge'?'VÓRTICE · CARREGANDO':'VÓRTICE · LIBERADO'):f.jump==='charge'?'CARREGANDO':f.jump==='air'?'EM VOO':f.jump==='land'?'ATERRISSAGEM':f.walking?'MARCHA':'ESTÁVEL';
 const jumpButton=el('mecaJump');jumpButton.disabled=!!f.jump||!!v.grip.held||energy.busy;jumpButton.style.setProperty('--charge',((f.charge??0)*100).toFixed(0)+'%');
 uiText(el('mecaJumpLabel'),f.jump==='charge'?'Carregando '+Math.round(f.charge*100)+'%':f.jump==='air'?'Em voo':f.jump==='land'?'Aterrissando':'Superpulo');
 el('mecaWrist').hidden=!v.grip.attachment||energyTool||fireTool;el('mecaWrist').disabled=!!f.jump||!!v.grip.held?.drop;uiText(el('mecaWrist'),v.grip.wristMode?'Voltar braço':'Girar punho');uiText(el('mecaRightLabel'),v.grip.wristMode?'Punho':'Braço D');
 el('mecaGrip').hidden=!v.grip.attachment;el('mecaGrip').disabled=!!f.jump||!!v.grip.held?.drop||energyTool&&(energy.busy||!!vortexFlight)||fireTool&&!!fireRing;
 uiText(el('mecaGrip'),fireTool?(f.jumpKind==='fire'&&f.jump==='charge'?'Carga '+Math.round(100*f.charge)+'%':fireRing?'Onda ativa':'Jump Fire Blast'):energyTool?(energy.phase==='charge'?'Carga '+Math.round(100*energy.charge)+'%':vortexFlight?'Vórtice ativo':'Liberar vórtice'):v.grip.attachment==='saw'?(v.grip.saw.active?'Parar serra':'Ligar serra'):last<(v.gripNoticeUntil??0)?'Local bloqueado':v.grip.held?.drop?'Soltando':v.grip.target===1?'Fechar garra':'Abrir garra');
 el('mecaFireEquip').hidden=!isSandbox;el('mecaFireEquip').disabled=!!v.grip.held||!!f.jump||energy.busy;uiText(el('mecaFireEquip'),fireTool?'Retirar núcleo JFB-01':'Equipar núcleo JFB-01');
 el('mecaVortexEquip').hidden=!isSandbox;el('mecaVortexEquip').disabled=el('mecaSawEquip').disabled=el('mecaEquip').disabled=!!v.grip.held||!!f.jump||energy.busy;uiText(el('mecaVortexEquip'),energyTool?'Retirar V-01':'Equipar vórtice V-01');uiText(el('mecaSawEquip'),v.grip.attachment==='saw'?'Retirar serra':'Equipar serra');uiText(el('mecaEquip'),v.grip.equipped?'Retirar garra':'Equipar garra');
 uiText(el('operationInfo'),phase+' · '+(v.grip.held?gripName(v.grip.held):v.grip.equipped?'Garra G-01':v.grip.attachment==='saw'?'Serra S-01':energyTool?'Vórtice V-01':fireTool?'Núcleo JFB-01':'Engates livres')+' · SET7 M-01');
 const eb=el('mecaEtherBoost');eb.hidden=!isSandbox||!etherOn;eb.disabled=!etherOn||ether.phase!=='ready'||!!f.jump;eb.style.setProperty('--ether-energy',Math.round(ether.fraction*100)+'%');
 uiText(eb,ether.phase==='charge'?'Éter · carga':ether.phase==='active'?'Éter '+Math.ceil(ether.remaining)+' s':ether.phase==='cooldown'?'Recarga '+Math.ceil(ether.remaining)+' s':'Sobrecarga Éter');
 el('mecaEtherEquip').hidden=!isSandbox;el('mecaEtherEquip').disabled=!!f.jump||energy.busy;uiText(el('mecaEtherEquip'),etherOn?'Retirar Núcleo do Éter':'Equipar Núcleo do Éter');
 const visor=el('mecaVisor');visor.hidden=!tractorCam?.first;
 uiText(el('mecaSpeed'),String(Math.round(Math.abs(v.pose.speed)*3.6*(etherOn?ether.rate:1))).padStart(2,'0'));
 uiText(el('mecaStep'),etherOn&&ether.phase==='active'?'ÉTER · '+Math.ceil(ether.remaining)+' s':phase);
}
function drawAux(v,dt,travel,groundTravel=travel){
 if(v.id==='mineHauler'){v.visual.render(mineSupport(v.pose),v.process,travel,dt);return;}
 if(v.id==='bucketwheel'){v.visual.render(wheelSupport(v.pose),v.arm,v.process,v.controller?.travel);return;}
 if(v.id==='meca'){v.controller??=createMecaDrive(v.pose,mecaClear,mecaSurface,mecaAirClear);v.pose=v.controller.pose;v.visual.render(v.pose,v.controller.frame(),v.grip,(x,z)=>earth.height(x,z));return;}
 if(v.id==='backhoe'){drawBackhoe(v,travel);return;}
 if(v.id==='excavator'){v.visual.render({...v.pose,...batGround(v.pose)},v.arm,v.controller?.travel);return;}
 if(v.id==='grader'){v.visual.render({...v.pose,...motorGraderGround(v.pose),down:v.down,angle:v.angle},dt,travel);return;}
 if(v.id==='utv'){v.visual.render(v.pose.rigid?v.pose:gradeTractor(v.pose,null));return;}
 if(v.id==='bicycle'){v.visual.render(gradeTractor(v.pose,'bicycle'),travel,v.controller?.lean??0,dt);return;}
 if(v.id==='bike'){v.visual.render(v.pose.bikePhysics?v.pose:gradeTractor(v.pose,null),travel,v.controller?.lean??0);return;}
 if(v.id==='old'){
  v.visual.render({...gradeTractor(v.pose,'old'),occupied:aux===v&&mode==='old'&&!!v.controller,engine:aux===v&&mode==='old'&&!!v.controller&&!!v.engine,throttle:v.throttle??0,
   braking:v.braking,lights:v.lights,warning:v.warning,down:v.fab?.lower??v.down,dt,travel});
  v.fab?.update(dt,groundTravel);return;
 }
 if(fabTractor(v.id)){
  v.visual.render({...gradeTractor(v.pose,v.id),occupied:aux===v&&mode===v.id&&!!v.controller,
   braking:v.braking,lights:v.lights,warning:v.warning,down:v.fab?.lower??v.down,dt,travel});
  v.fab?.update(dt,groundTravel);return;
 }
 v.visual.render({...gradeTractor(v.pose,v.id),tool:v.tool,down:v.down,dt:dt||.12,travel});
}
// Na Carreira os outros veículos se afastam pelo centro. O nariz do BRASA X6 passa
// desse raio, então o contato com ele usa o contorno dos dois corpos.
function bodiesTouch(a,p,b,q){
 const edge=(kind,s,other,t)=>{
  const [w,nose,tail]=bodyOf(kind),c=Math.cos(s.yaw),n=Math.sin(s.yaw);
  for(let i=0;i<=8;i++){
   const v=-tail+(nose+tail)*i/8;
   for(const u of [-w,0,w])if(vehicleCovers(other,t,s.x+u*c+v*n,s.z-u*n+v*c,.05))return true;
  }
  return false;
 };
 return edge(a,p,b,q)||edge(b,q,a,p);
}
function longBodyHit(v,next){
 const hit=(id,q)=>bodyOf(id)&&q&&Math.hypot(q.x-next.x,q.z-next.z)<7.5&&bodiesTouch(v.id,next,id,q)&&!bodiesTouch(v.id,v.pose,id,q);
 const extra=spareBodies().some(([id,q])=>['brasa','boreal','q4'].includes(v.id)||['brasa','boreal','q4'].includes(kindOf(id))?hit(id,q):false);
 if(extra)return true;
 if(!['brasa','boreal','q4'].includes(v.id))return hit('brasa',campAux.brasa?.pose)||hit('boreal',campAux.boreal?.pose)||hit('q4',campAux.q4?.pose);
 return hit('tractor',campOwned('tractor')?tractorPose:null)||hit('compact',compactHaul?.pose)||hit('truck',haul?.pose)||hit('combine',lastManualCombine)||
  hit('raptor',ownsRaptor()?raptorDrive?.state:null)||hit('plane',planeState?.ground?planeState:null)||Object.values(campAux).some(a=>a!==v&&hit(a.id,a.pose));
}
async function startAux(id){
 if(fleetGuard(id))return;
 const v=campAux[id];
 if(!v||!campOwned(id)||isCampaign&&!campNearVehicle(id))return;
 if(mode!=='map'){leave();if(mode!=='map')return;}
 if(id==='mineHauler'){
  if(!isSandbox)return;closePanel();setMark(false);storeView();aux=v;v.controller=weightedDrive(v.id,v.pose,(x,z,yaw)=>{const q={x,z,yaw};fellVehicleTrees(id,v.pose,q);return mineClear(q);},{forward:5.3,reverse:2.45,wheelbase:5.6,steeringLimit:.62,neutralBrake:8});v.pose=v.controller.pose;enter(id,v.spec.name);drawAux(v,0,0);syncMineHauler();beginTractorView();return;
 }
 if(id==='bucketwheel'){
  if(!isSandbox)return;closePanel();setMark(false);storeView();aux=v;wheelLeft.reset();wheelRight.reset();
  v.controller=createWheelDrive(v.pose,(candidate,old)=>{
   if(!wheelReach(candidate,v.arm))return false;fellVehicleTrees('bucketwheel',old,candidate);if(!wheelBaseClear(candidate,old))return false;
   const gap=q=>wheelGap(wheelSupport(q),v.arm,earth.height);
   return gap(candidate)>=Math.min(-.82,gap(old))-.002;
  });v.pose=v.controller.pose;enter(id,v.spec.name);drawAux(v,0,0);syncBucketWheel();beginTractorView();return;
 }
 if(id==='meca'){
  closePanel();setMark(false);storeView();aux=v;v.controller=createMecaDrive(v.pose,(p,old)=>{if(!cargoMoveAllowed(v,p,old))return false;fellVehicleTrees('meca',old,p);return mecaClear(p,old);},mecaSurface,mecaAirClear);
  v.pose=v.controller.pose;enter(id,v.spec.name);drawAux(v,0,0);beginTractorView();syncMeca();return;
 }
 if(id==='backhoe'){
  closePanel();setMark(false);storeView();aux=v;
  v.station=v.joints.legs>.001||!rearTransport(v.joints)?'rear':'front';v.legTarget=v.joints.legs>.001?1:0;v.legNotice='';if(v.station==='rear'&&!v.legTarget)deployBackhoe(v);v.parking=false;v.credit=0;
  v.controller=weightedDrive(v.id,v.pose,(x,z,yaw)=>{const next={x,z,yaw};fellVehicleTrees('backhoe',v.pose,next);return backhoeClear(next,v.pose);},{forward:4.6,reverse:2,wheelbase:1.79,steeringLimit:.67,neutralBrake:18});
  v.pose=v.controller.pose;enter(id,v.spec.name);drawBackhoe(v);syncBackhoe();beginTractorView();return;
 }
 if(id==='excavator'){
  closePanel();setMark(false);storeView();aux=v;v.working=true;v.goal=null;v.noticeTime=0;resetExcInputs();
  v.controller=createExcavatorDrive(v.pose,candidate=>{
   fellVehicleTrees('excavator',v.pose,candidate);if(!excavatorClear(candidate,v.pose))return false;
   const gap=pose=>excavatorContactGap(excavatorEdge({...pose,...batGround(pose)},v.arm),earth.height);
   // The tracks may move with the arm, but cannot push a buried bucket
   // farther into solid ground. Lifting or moving away always remains possible.
   return gap(candidate)>=Math.min(-.23,gap(v.pose))-.002;
  });v.pose=v.controller.pose;
  enter(id,v.spec.name);implement.hidden=false;drawAux(v,0,0);syncExc();beginTractorView();return;
 }
 if(id==='grader'){
  closePanel();setMark(false);storeView();aux=v;v.down=false;v.pass=v.engage=0;v.gradePrev={...v.pose};v.moved=v.paved=false;
  v.controller=weightedDrive(v.id,v.pose,(x,z,yaw)=>{const next={x,z,yaw};fellVehicleTrees('grader',v.pose,next);return graderClear(next);},{forward:4,reverse:1.6,wheelbase:3.65,steeringLimit:.64,neutralBrake:12,
   afterMove(p,ds){
    if(!v.down||v.engage<.24||ds<=0){v.gradePrev={...p};v.pass=0;return;}
    v.pass+=ds;if(v.pass<.12)return;const distance=v.pass;v.pass=0;
    let paved=0;
    v.moved=gradePass(earth,p,v.angle,targets=>{
     if(sandboxRoads&&v.angle===1)paved=sandboxRoads.work(targets,roadBuildAllowed,distance);
    },{previous:v.gradePrev,budget:Math.max(2,Math.round(distance*18)),support:motorGraderGround(p)})>0;
    v.gradePrev={...p};
    v.paved=paved>0;
   }});
  v.pose=v.controller.pose;enter(id,v.spec.name);el('auxTool').hidden=implement.hidden=false;
  drawAux(v,0,0);syncAux();beginTractorView();return;
 }
 if(id==='utv'){
  if(bikeLoading)return;bikeLoading=true;
  try{
   const api=await import('./raptor-rigidbody-001.js?v=011');
   await api.initRaptorRigid();if(mode!=='map')return;
   const traffic=(x,z,yaw)=>{
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const parked=[['tractor',campOwned('tractor')?tractorPose:null],['compact',compactHaul?.pose],['truck',haul?.pose],['raptor',ownsRaptor()?raptorDrive?.state:null],['combine',lastManualCombine],['plane',planeState?.ground?planeState:null],...Object.entries(campAux).filter(([k])=>k!=='utv').map(([k,m])=>[k,m.pose]),...spareBodies()];
    return [[0,0],[-.62,.97],[.62,.97],[-.62,-.97],[.62,-.97]].some(([a,b])=>{
     const u=x+a*c+b*s,w=z-a*s+b*c;
     return parked.some(([k,p])=>vehicleCovers(k,p,u,w,.08))||trailerOccupies(compactHaul?.trailer,u,w,.08)||compactRack?.ownOccupies(u,w)||largeRack?.ownOccupies(u,w)||!!demolition?.blocks(u,w,.12);
    });
   };
   const core=api.createRaptorRigid(utvLand,v.pose,'4H',loopCourse()&&useRigidRaptor?raptorSteelDeck(loopCourse(),true):null,{...UTV,traffic});
   v.controller={pose:core.state,step:core.step,recover:core.recover,parkPose:()=>core.snapshot().pose,relocate:core.relocate,dispose:core.dispose};
   v.pose=core.state;aux=v;setMark(false);closePanel();storeView();enter('utv',v.spec.name);drawAux(v,0,0);syncAux();beginTractorView();
  }catch(error){console.warn('Física do UTV indisponível.',error);announce('Não foi possível iniciar a física do UTV. Tente novamente.');}
  finally{bikeLoading=false;}
  return;
 }
 // Veículos e implementos parados no caminho das duas rodas.
 const twoWheelTraffic=(a,b)=>
   [['tractor',campOwned('tractor')?tractorPose:null],['compact',compactHaul?.pose],
    ['truck',haul?.pose],['combine',lastManualCombine],['plane',planeState?.ground?planeState:null],
    ['raptor',ownsRaptor()?raptorDrive?.state:null],
    ...Object.entries(campAux).filter(([k])=>k!==id).map(([k,m])=>[k,m.pose]),...spareBodies()]
   .some(([kind,p])=>vehicleCovers(kind,p,a,b,.11))||trailerOccupies(compactHaul?.trailer,a,b,.05)||
    compactRack?.ownOccupies(a,b)||largeRack?.ownOccupies(a,b);
 if(id==='bicycle'){
  closePanel();setMark(false);storeView();aux=v;
  v.controller=createBicycleDrive(v.pose,(x,z,yaw)=>bicycleClear(world,x,z,yaw,twoWheelTraffic));v.pose=v.controller.pose;
  enter('bicycle',v.spec.name);v.visual.setOccupied(true);drawAux(v,0,0);syncAux();beginTractorView();return;
 }
 if(id==='bike'){
  if(bikeLoading)return;bikeLoading=true;
  const own=twoWheelTraffic;
  const clear=(x,z,yaw)=>trailBikeClear(world,x,z,yaw,own);
  const traffic=(x,z,yaw)=>{
   const sn=Math.sin(yaw),cs=Math.cos(yaw);
   for(const [dx,dz] of [[0,0],[0,.57],[0,-.48],[-.13,.17],[.13,.17]]){
    if(own(x+dx*cs+dz*sn,z-dx*sn+dz*cs))return true;
   }
   return false;
  };
  try{
   const physics=await import('./trail-bike-rigid-001.js?v=007');
   await physics.initTrailBikeRigid();
   if(mode!=='map')return;
   v.controller=physics.createTrailBikeRigid(bikeLand??raptorLand,v.pose,{deck:loopCourse()&&useRigidRaptor?raptorSteelDeck(loopCourse(),true):null,
    traffic,terrainRevision:()=>earth.revision});
  }catch(error){
   console.warn('Física de corpo rígido da moto indisponível.',error);
   if(mode!=='map')return;
   v.controller=createTrailBikeDrive(v.pose,clear);
  }finally{bikeLoading=false;}
  closePanel();setMark(false);storeView();aux=v;v.pose=v.controller.pose;
  enter('bike',v.spec.name);v.visual.setOccupied(true);drawAux(v,.04,0);syncAux();beginTractorView();return;
 }
 closePanel();setMark(false);storeView();aux=v;if(!v.tool||!fabTractor(id)&&id!=='old')aux.down=false;
 if(id==='old'){v.engine=false;v.crank=v.failIn=0;v.warned=false;}
 v.traction=createMudTraction(mudPatches,id==='tracked'||id==='q4'||id==='boreal'||id==='brasa'?'raptor':'tractor');
 v.controller=weightedDrive(v.id,v.pose,(x,z,yaw)=>{fellVehicleTrees(v.id,v.pose,{x,z,yaw});return canTractor(x,z,yaw,v.id==='tracked'&&isSandbox,v.id)&&(isSandbox||!largeRack?.movementBlock({x,z,yaw},v.pose))&&
  (isSandbox||!longBodyHit(v,{x,z,yaw}));},
  {forward:v.spec.power,reverse:id==='brasa'?2.6:id==='boreal'?2.2:id==='q4'?2.4:1.85,wheelbase:id==='brasa'?BRASA_BASE:id==='boreal'?BOREAL_BASE:id==='q4'?Q4_BASE:v.id==='medium'?MEDIUM_BASE*v.spec.scale:v.id==='old'?OLD_BASE*v.spec.scale:1.22,steeringLimit:id==='brasa'?BRASA_LOCK:id==='boreal'?.72:id==='q4'?.65:v.id==='medium'?MEDIUM_LOCK:v.id==='old'?OLD_LOCK:.7,neutralBrake:15,beforeMove:(a,b,s)=>sandboxTrees?((v.id==='tracked'?trackedImpact(a,b,s):fleetImpact(a,b,s,v.id))&&towStep(a,b)):true,
   afterMove(p,travel){
    if(v.fab&&!v.tool){
     if(v.fab.approach(travel,saveLocked||!!towing.cable||fleetDamage?.broken(v.id))){
      syncAux();setQuickMenu(false);vehicleQuickNotice(v.fab.message());
     }
     return;
    }
    if(!v.tool||v.tool==='fertilizer'||!v.down||travel<=0||v.fab&&!v.fab.working)return;
    const dx=Math.sin(p.yaw),dz=Math.cos(p.yaw);
    if(v.fab?.work==='seed'){
     v.fab.sow((x,z)=>{
      const cut={offset:0,halfWidth:0,single:true};
      if(isSandbox){
       const result=farm.manualWork('seed',x,z,dx,dz,cut);
       noteFreeWork(result);return result;
      }
      const field=farm.at(Math.round(x),Math.round(z));
      if(!field)return;
      const result=farm.work(field.id,'seed',x,z,dx,dz,cut);
      compactDirty||=!!result.changed;
      if(result.needSeeds)vehicleQuickNotice(result.reason);
      return result;
     });
     return;
    }
    const offset=v.fab?.cut.offset??-1.26*v.spec.scale,span=v.fab?.cut.halfWidth??v.spec.width;
    if(v.fab?.work==='harvest'){
     // Colheitadeira velha: só trigo e canola, e o grão vai direto para os sacos.
     const field=isCampaign?farm.get(starterId):farm.at(Math.round(p.x+dx*offset),Math.round(p.z+dz*offset));
     if(!field)return;
     if(field.crop==='corn'){vehicleQuickNotice('A colheitadeira velha não colhe milho.');return;}
     const worked=farm.work(field.id,'harvest',p.x,p.z,dx,dz,{offset,halfWidth:span,bag:true});
     compactDirty||=!!worked.changed;
     if(worked.changed)v.fab.fill(worked.changed);
     return;
    }
    if(isCampaign){
     const worked=farm.work(starterId,v.fab?.work??v.tool,p.x,p.z,dx,dz,{offset,halfWidth:span});
     compactDirty||=!!worked.changed;
     if(worked.needSeeds)vehicleQuickNotice(worked.reason);
     return;
    }
    if(isSandbox){noteFreeWork(farm.manualWork(v.fab?.work??v.tool,p.x,p.z,dx,dz,{offset,halfWidth:span}));return;}
    // A wide implement may straddle adjacent fields in the Laboratory.
    const plots=new Set();
    for(const cross of [-span,-span*.5,0,span*.5,span]){
     const plot=farm.at(Math.round(p.x+dx*offset-dz*cross),Math.round(p.z+dz*offset+dx*cross));
     if(plot)plots.add(plot.id);
    }
    for(const field of plots){
     const worked=farm.work(field,v.fab?.work??v.tool,p.x,p.z,dx,dz,{offset,halfWidth:span});
     compactDirty||=!!worked.changed;
    }
   }});
 v.pose=v.controller.pose;
 enter(id,v.spec.name);el('auxTool').hidden=implement.hidden=false;
 syncAux();drawAux(v,.04,0);beginTractorView();
}
function syncAux(note=''){
 if(aux.id==='old'){
  const kit=aux.fab;
  uiText(implement,(aux.down?'Levantar ':'Baixar ')+(kit?.label?.toLowerCase()??'engate'));implement.setAttribute('aria-pressed',String(aux.down));
  el('fabHitch').hidden=!aux.tool;if(aux.tool)uiText(el('fabHitch'),'Soltar '+kit.label.toLowerCase());el('fabHitch').disabled=!!kit?.busy;
  uiText(el('auxTool'),['Faróis desligados','Faróis ligados','Luzes de trabalho'][aux.lights]);
  uiText(el('mediumWarning'),aux.warning?'Pisca-alerta ligado':'Pisca-alerta desligado');el('mediumWarning').setAttribute('aria-pressed',String(aux.warning));
  syncEngine();
  uiText(el('operationInfo'),note||(aux.engine?kit?.message()??'Engate livre':'Motor desligado · toque em Ligar'));
  return;
 }
 if(fabTractor(aux.id)){
  const kit=aux.fab;
  uiText(implement,(aux.down?'Levantar ':'Baixar ')+(kit?.label?.toLowerCase()??'engate'));
  el('fabHitch').hidden=!aux.tool;
  if(aux.tool)uiText(el('fabHitch'),'Soltar '+kit.label.toLowerCase());
  el('fabHitch').disabled=!!kit?.busy;
  implement.setAttribute('aria-pressed',String(aux.down));
  el('auxTool').hidden=aux.id==='tracked';uiText(el('auxTool'),['Faróis desligados','Faróis ligados','Luzes de trabalho'][aux.lights]);
  uiText(el('mediumWarning'),aux.warning?'Giroflex ligado':'Giroflex desligado');
  el('mediumWarning').setAttribute('aria-pressed',String(aux.warning));
  uiText(el('operationInfo'),note||kit?.message()||'Engate livre');
  return;
 }
 if(aux.id==='grader'){
  uiText(implement,aux.down?'Levantar lâmina':'Baixar lâmina');
  implement.setAttribute('aria-pressed',String(aux.down));
  uiText(el('auxTool'),'Lâmina: '+['esquerda','reta','direita'][aux.angle]);
  uiText(el('operationInfo'),note||(aux.down?(isSandbox&&aux.angle===1?(aux.paved?'Estrada de terra · solo compactado':'Avance devagar em solo livre · lâmina reta'):(aux.moved?'Nivelando · terra redistribuída':'Avance devagar sobre um desnível')):'Baixe a lâmina para nivelar. Toque no ângulo pra mudar o lado.'));
  return;
 }
 if(aux.id==='utv'){
  const p=aux.pose;bikeRecover().hidden=isSandbox||!(p.rigid?.up<.55||p.stuck);uiText(bikeRecover(),'Recuperar UTV');
  uiText(el('operationInfo'),Math.round(raptorKmh(p.speed))+' km/h · '+p.gear+' · '+p.note);return;
 }
 if(aux.id==='bicycle'){uiText(el('operationInfo'),Math.round(raptorKmh(aux.pose.speed))+' km/h');return;}
 if(aux.id==='bike'){
  uiText(bikeRecover(),'Recuperar moto');const p=aux.pose;
  bikeRecover().hidden=isSandbox||!p.fallen;
  uiText(el('operationInfo'),(p.bikePhysics?Math.round(raptorKmh(p.speed)):Math.round(Math.abs(p.speed)*13))+' km/h · '+
   (p.fallen?'Moto caída':p.airborne?'No ar':p.bikePhysics?'Trilha':'Física clássica'));return;
 }
 const name=aux.tool==='seed'?'Semeadeira':'Arado';
 uiText(el('auxTool'),'Trocar: '+name);
 uiText(implement,(aux.down?'Levantar ':'Baixar ')+name.toLowerCase());
 implement.setAttribute('aria-pressed',String(aux.down));
 uiText(el('operationInfo'),note||name+' · '+(aux.id==='tracked'?5:3)+' fileiras · '+(aux.down?'Implemento trabalhando':'Implemento levantado'));
}
function toggleAux(){if(aux?.fab?.busy)return;if(!aux||['bike','bicycle','utv','meca'].includes(aux.id))return;if(towing.cable){uiText(el('operationInfo'),fabTractor(aux.id)?'Solte o cabo antes de baixar o engate.':'Solte o cabo antes de baixar o implemento.');return;}if(aux.id==='backhoe'){scoopBackhoe(aux);return;}if(aux.id==='excavator'){toggleExc();return;}aux.down=!aux.down;if(aux.id==='grader'){aux.pass=aux.engage=0;aux.moved=false;}syncAux();}
function swapAuxTool(){
 if(!aux||['bike','bicycle','utv','meca'].includes(aux.id))return;
 if(aux.id==='backhoe'){if(aux.station==='rear')aux.parking=true;return;}
 if(aux.id==='excavator'){prepExc();return;}
 if(fabTractor(aux.id)||aux.id==='old'){aux.lights=(aux.lights+1)%3;syncAux();return;}
 if(aux.id==='grader'){aux.angle=(aux.angle+1)%3;syncAux();return;}
 if(aux.down||Math.abs(aux.pose.speed??0)>.24){syncAux('Pare e levante o implemento para trocar.');return;}
 aux.tool=aux.tool==='plow'?'seed':'plow';drawAux(aux,.1,0);syncAux();save();
}
function moveAux(dt,dirs){
 const v=aux;if(v.id==='mineHauler'){driveMineHauler(v,dt,dirs);return;}if(v.id==='bucketwheel'){driveBucketWheel(v,dt,dirs);return;}
 if(v.fab?.busy){
  const done=v.fab.step(dt);drawAux(v,dt,0);applyTractorCamera(dt);
  if(done){syncAux();updateBoardButton();vehicleQuickNotice(v.fab.message());save();}
  return;
 }
 if(v.id==='backhoe'){driveBackhoe(v,dt,dirs);return;}if(v.id==='excavator'){driveExc(v,dt,dirs);return;}
 let {throttle,turn}=vehicleAxes(dirs,drivingTouch.state);
 if(v.id==='old')throttle=oldTractorStep(v,dt,throttle);
 if(v.id==='meca'){
  mecaSupportTargets=fleetTargets('meca').filter(t=>Math.hypot(t.pose.x-v.pose.x,t.pose.z-v.pose.z)<6);
  const rate=v.grip.ether.update(dt,v.grip.etherEquipped),localDt=dt*rate,braced=v.grip.vortex.busy;
  try{v.controller.update(dt,v.grip.held?.drop||braced?0:throttle,braced?0:turn,rate);}finally{mecaSupportTargets=null;}
  const h=v.grip.held,previous=h&&!h.drop?{...v.grip.arms[1]}:null,previousWrist=previous?{...v.grip.wrist}:null;
  let releaseEnergy=false;
  for(let left=localDt;left>1e-8;){const d=Math.min(.05,left);left-=d;v.grip.update(d,[mecaLeft.state,mecaRight.state],v.controller.jumping||!!h?.drop||braced);const fired=v.grip.vortex.update(d);releaseEnergy||=fired;}
  v.pose=v.controller.pose;drawAux(v,dt,0);if(releaseEnergy)launchMecaVortex(v);const impact=v.controller.takeImpact();if(impact)launchMecaFire(v,impact);
  if(previous){
   const t=gripTarget(v,h);
   h.node.getWorldPosition(mecaGripOrigin);
   if(cargoAllowed(h,mecaGripOrigin)&&!cargoAllowed({...h,bounds:t.bounds},t.position)){Object.assign(v.grip.arms[1],previous);Object.assign(v.grip.wrist,previousWrist);drawAux(v,0,0);}
  }
  tickMecaGrip(v,localDt);tickMecaSaw(v,localDt);syncMeca();applyTractorCamera(dt);return;
 }
 if(v.id==='grader'){
  v.engage=v.down?v.engage+dt:0;
  const travel=v.controller.update(dt,v.down&&throttle>0?throttle*.46:throttle,turn);
  v.pose=v.controller.pose;drawAux(v,dt,travel);syncAux();applyTractorCamera(dt);return;
 }
 if(v.id==='utv'){
  const touch=drivingTouch.state,gas=touch.throttleHeld?touch.throttle:Number(dirs.has('up'));
  const p=v.pose,{throttle,brake,reverse}=raptorPedals.sample(dt,{gas,brake:Math.max(touch.brake,Number(dirs.has('down'))),speed:p.speed,grounded:!p.airborne&&p.rigid.up>.45});
  drivingTouch.showReverse(reverse);
  v.controller.step(dt,throttle,turn,{brake});v.pose=v.controller.pose;
  drawAux(v,dt,0);syncAux();applyTractorCamera(dt);return;
 }
 if(v.id==='bike'||v.id==='bicycle'){
  const mud=roadMudAt(mudPatches,v.pose.x,v.pose.z)?.strength??0;
  const travel=v.controller.update(dt,throttle*(v.pose.bikePhysics?1:1-mud*.27),turn);
  v.pose=v.controller.pose;drawAux(v,dt,travel);syncAux();applyTractorCamera(dt);return;
 }
 if(fabTractor(v.id)||v.id==='old')v.braking=Math.abs(v.pose.speed)>.04&&v.pose.speed*throttle<=0;
 if(v.id==='old')v.throttle=Math.abs(throttle);
 const input=v.fab?v.fab.driveInput(throttle):throttle;
 const grip=v.traction.step(v.pose,dt,input);
 // The tracked version keeps working traction on soft ground at lower travel speed.
 const power=(v.id==='tracked'||v.id==='q4'||v.id==='boreal'||v.id==='brasa')&&input?Math.sign(input)*Math.max(Math.abs(grip.throttle),Math.abs(input)*(v.id==='brasa'?.75:v.id==='boreal'?.62:v.id==='q4'?.65:.48)):grip.throttle;
 const travel=v.controller.update(dt,power*(towing.cable?.target?.drag??1),turn);
 v.pose=v.controller.pose;
 drawAux(v,dt,travel+grip.spin*Math.sign(throttle),travel);applyTractorCamera(dt);
 if(v.tool==='fertilizer'&&travel>0&&v.fab.working){
  const changed=farm.fertilize(v.fab.spray());
  if(changed){compactDirty=true;vehicleQuickNotice('Adubação · +'+changed+(changed===1?' célula':' células')+(isCampaign?' · restam '+campaign.fertilizerStock():''));if(noFertilizer())save();}
  if(noFertilizer()){syncAux();vehicleQuickNotice(NO_FERTILIZER);}
 }
 if(v.fab&&!v.tool&&document.body.dataset.menuOpen==='true'&&travel)syncAux();
}

function campVehiclePose(id){
 if(id==='tractor')return tractorPose;
 if(id==='truck')return haul?.pose;
 if(id==='plane')return planeState;
 if(id==='raptor')return raptorDrive?.state;
 return campAux[id]?.pose;
}
function campStart(id){
 if(id==='compact')return startCompact();
 if(id==='combine')return startDrive(lastManualCombine?.id??starterId,'harvest');
 if(id==='tractor')startTractor();
 else if(id==='truck')startHaul();
 else if(id==='plane')startPlane();
 else if(id==='raptor')startRaptor();
 else return startAux(id);
}
// Entrar em outra unidade do mesmo modelo: as duas trocam de lugar, cada uma com a própria carga e o próprio implemento.
function swapUnit(uid){
 const s=spares?.get(uid);if(!s)return '';
 const kind=s.kind,v=campAux[kind],from=vehiclePose(kind),next=s.state,mine={};
 if(!from)return 'Veículo indisponível agora.';
 if(kind==='tractor'&&earth.mounted)return 'Guarde a pá do outro trator antes de usar este.';
 if(kind==='truck'&&haul.active)return 'Pause a rota do outro caminhão antes de usar este.';
 const at={x:from.x,z:from.z,yaw:from.yaw};
 if(v?.fab){const kept=v.fab.stow();if(kept)mine.tool=kept;}
 if(kind==='tractor'){const kept=largeRack?.stow(tractorPose);if(kept)mine.rack=kept;}
 if(kind==='compact'){
  const kept=compactRack?.stow(compactHaul.pose),pair=compactHaul.exchange({pose:s.pose,...next});
  if(!pair){if(kept)compactRack.take(kept,compactHaul.pose);return 'Trator indisponível agora.';}
  if(kept)mine.rack=kept;Object.assign(mine,{trailer:pair.trailer,attached:pair.attached,...(pair.cargo?{cargo:pair.cargo,crop:pair.crop}:{})});
  if(next.rack&&!compactHaul.attached)compactRack.take(next.rack,compactHaul.pose);
  drawCompact(.3);
 }else if(kind==='truck'){
  const other=haul.exchange({pose:s.pose,...next});if(!other)return 'Caminhão indisponível agora.';
  if(other.cargo)Object.assign(mine,{cargo:other.cargo,item:other.item});
  truckMesh?.render(gradeTractor(haul.pose,null),0,haul.cargo);
 }else if(!moveParkedVehicle(kind,s.pose)){if(mine.tool)v.fab.take(mine.tool);return 'Veículo indisponível agora.';}
 if(v?.fab&&next.tool){v.fab.take(next.tool);drawAux(v,0,0);}
 if(kind==='tractor'&&next.rack&&largeRack.take(next.rack,tractorPose))largeTools.render(largeRack,tractorPose,.3);
 wheelTracks?.lift?.(kind);coasting.delete(kind);coasting.delete(uid);serviceBook.swap(kind,uid);grime.swap(kind,uid);swapSkins(kind,uid);
 s.pose=at;s.state=mine;spares.place(s);save();return null;
}
function boardUnit(id){
 if(!String(id).includes('#'))return campStart(id);
 const why=swapUnit(id);
 if(why!==null){vehicleQuickNotice(why||'Veículo indisponível agora.');return;}
 return campStart(kindOf(id));
}
const spareNote=s=>s.state.tool?(implementNames[fabPool?.get(s.state.tool.uid)?.id]??'Implemento')+' no engate. ':s.state.cargo?'Carga: '+s.state.cargo+'. ':'';
function campNearVehicle(id){return !!walk&&vehicleDistance(id,campVehiclePose(id),walk.x,walk.z)<=1.1;}
// Only actual world bodies participate. A locked display is solid but not boardable.
function walkingVehicles(){
 const list=[];
 const add=(id,pose,root,owned=true,canBoard=true)=>{
  if(fleetDamage?.erased(id)||!pose||!root?.visible||!Number.isFinite(pose.x)||!Number.isFinite(pose.z))return;
  const available=owned&&canBoard&&
   !(campAux.meca?.grip?.held?.kind==='vehicle'&&campAux.meca.grip.held.id===id)&&
   Math.abs(pose.speed??0)<.35&&!pose.airborne&&!pose.recovering;
  const broken=!!fleetDamage?.broken(id);
  // A destroyed vehicle is still visible and solid. Offer its existing repair
  // action instead of silently hiding the proximity button on the player.
  list.push({id,pose,boardable:available&&!broken,repairable:available&&broken&&isSandbox&&!saveLocked});
 };
 const helperBusy=helpers?.activeId!=null||helpers?.itineraryRunning;
 const displayed=r=>r&&({x:r.position.x,z:r.position.z,yaw:r.rotation.y});
 add('tractor',helperBusy?displayed(tractor?.root):tractorDrive?.pose??tractorPose,tractor?.root,campOwned('tractor'),!helperBusy);
 add('compact',compactHaul?.pose,compactMesh?.root,!isCampaign||!!campaign?.state().tractor,!!compactHaul?.pose);
 add('truck',haul?.pose,truckMesh?.root,campOwned('truck'),!haul?.active);
 add('raptor',raptorDrive?.state,raptorMesh?.root,!!ownsRaptor());
 if(planeState?.ground)add('plane',planeState,planeMesh?.root,campOwned('plane'),!planeState.recovery);
 add('combine',lastManualCombine,parkedManual?.visual?.root,!isCampaign||!!campaign?.state().combine,!!farm.get(lastManualCombine?.id));
 if(helperCombine)add('combine',displayed(helperCombine.root),helperCombine.root,true,false);
 for(const [id,v] of Object.entries(campAux))add(id,v.pose,v.visual.root,campOwned(id));
 for(const s of spares?.list??[]){
  add(s.uid,s.pose,s.root,true,s.kind!=='combine'||!!farm.get(lastManualCombine?.id));
  if(s.cart?.visible)add('trailer#'+s.uid,s.state.trailer,s.cart,true,false);
 }
 return list;
}
function campWalkVehicle(){
 if(!walk)return null;
 return nearbyBoardable(walkingVehicles(),walk.x,walk.z)?.id??null;
}
let quickNoticeUntil=0;
function vehicleQuickNotice(message){
 if(!message)return;
 const n=el('vehicleQuickNotice');uiText(n,message);n.hidden=false;quickNoticeUntil=last+2800;
}
function detachableOptions(){
 const options=[];
 if(mode==='compact'){
  if(compactHaul?.attached)options.push({kind:'compact',name:'Carretinha'});
  else if(compactRack?.attached)options.push({kind:'compact',name:IMPLEMENTS[compactRack.attached].name});
 }else if(mode==='tractor'){
  if(largeRack?.attached)options.push({kind:'large',name:IMPLEMENTS[largeRack.attached].name});
  if(earth?.mounted)options.push({kind:'loader',name:'Pá'});
 }else if((fabTractor(mode)||mode==='old')&&aux?.tool&&!aux.fab.busy){
  options.push({kind:'medium',name:aux.fab.label});
 }else if(mode==='meca'&&aux?.grip.attachment){
  options.push({kind:'meca',name:aux.grip.attachment==='saw'?'Serra':aux.grip.attachment==='vortex'?'Vórtice V-01':aux.grip.attachment==='fire'?'Núcleo JFB-01':'Garra'});
 }
 return options;
}
function updateBoardButton(){
 const note=mode==='walk'&&!panel.open?noteNear():null,read=el('readNote');read.hidden=!note;if(note){if(note.bed)read.dataset.bed='1';else delete read.dataset.bed;if(note.post)read.dataset.post='1';else delete read.dataset.post;read.setAttribute('aria-label',note.action);uiText(read.querySelector('span'),note.workshop?'Oficina':note.bed?'Dormir':note.post?posts.label(note.post):note.keepsake?'Abrir':'Ler');}
 const b=el('boardVehicle'),detach=el('quickDetach'),loader=el('quickDetachLoader');
 const driving=mode!=='map'&&mode!=='walk'&&!panel.open;
 const interaction=mode==='walk'&&walk&&!panel.open&&document.body.dataset.menuOpen!=='true'?nearbyBoardable(walkingVehicles(),walk.x,walk.z,.85,true):null;
 b.hidden=!interaction&&!driving;
 if(driving){
  uiText(el('boardVehicleLabel'),'Sair');b.setAttribute('aria-label','Sair do veículo');b.title='Sair do veículo';
 }else if(interaction){
  const action=interaction.repairable?'Reparar':'Entrar',name=vehicleName(interaction.id);
  uiText(el('boardVehicleLabel'),action);b.setAttribute('aria-label',action+': '+name);b.title=action+': '+name;
 }
 const options=driving?detachableOptions():[];
 detach.hidden=!options.length;loader.hidden=options.length<2;
 if(options.length){
  const name=options[0].name;uiText(el('quickDetachLabel'),'Soltar '+name.toLowerCase());detach.setAttribute('aria-label','Desengatar '+name);detach.title='Desengatar '+name;
 }
 if(last>=quickNoticeUntil)el('vehicleQuickNotice').hidden=true;
}
// Aba, minimapa e mapa grande. Nada daqui vai para o save.
let farmMap=null,miniOpen=false,mapTop='',miniNext=0,surveyNext=0;
const mapTab=el('mapTab'),miniMap=el('miniMap'),miniMapCanvas=el('miniMapCanvas');
function mapPlayer(){
 if(mode==='walk'&&walk)return {x:walk.x,z:walk.z,heading:{x:Math.sin(walk.yaw),z:-Math.cos(walk.yaw)}};
 const p=mode==='plane'?planeState:mode!=='map'?tractorState():null;
 return p&&Number.isFinite(p.x)&&Number.isFinite(p.z)?{x:p.x,z:p.z,heading:{x:Math.sin(p.yaw??0),z:Math.cos(p.yaw??0)}}:null;
}
function mapPlaces(){
 const out=[],add=(id,kind,name,q)=>{if(q&&Number.isFinite(q.x)&&Number.isFinite(q.z))out.push({id,kind,name,x:q.x,z:q.z});};
 if(isCampaign)add('house','home','Minha casa',campHome);
 const plots=farm.list();for(const p of plots)add('field'+p.id,'field',plots.length<2?'Meu campo':'Campo '+p.id,{x:p.x+(p.width-1)/2,z:p.z+(p.depth-1)/2});
 add('shop','shop','Concessionária Verts',verts?.shop??campSites?.shop);
 add('market','market','Mercado Agrícola',marketView?.root.position??campSites?.market);
 add('board','board','Mural de encomendas',boardView?.site);add('workshop','workshop','Oficina agrícola',shed?.site);
 if(isCampaign&&campOwned('truck'))add('load','mill','Ponto de carga',campSites?.mill);add('well','well','Poço',campSites?.well);
 const s=isCampaign?campaign.state():null;
 for(const v of walkingVehicles()){
  if(v.id===mode||mode==='drive'&&v.id==='tractor')continue;
  if(s&&!(v.id==='compact'?s.tractor:v.id==='combine'?s.combine:v.id.includes('#')?!v.id.startsWith('trailer'):campOwned(v.id)))continue;
  add('v-'+v.id,'vehicle',vehicleName(v.id),v.pose);
 }
 return out;
}
function openFarmMap(){
 farmMap??=createFarmMap(world,{plots:()=>farm.list(),contains:i=>farm.contains(i),places:mapPlaces,player:mapPlayer,extra(c,px){
  c.fillStyle='#b9b4a4';for(let i=0;i<world.W*world.H;i++){const x=i%world.W,z=Math.floor(i/world.W);if(verts?.yard(x,z)||marketView?.yard(x,z)||shed?.yard(x,z))c.fillRect(x*px,z*px,px,px);}
  if(sandboxRoads){c.fillStyle='#c9a877';for(let i=0;i<world.W*world.H;i++){const x=i%world.W,z=Math.floor(i/world.W);if(sandboxRoads.strength(x,z)>.4)c.fillRect(x*px,z*px,px,px);}}
 }});
 return farmMap;
}
function setMiniMap(open){
 miniOpen=open;miniNext=surveyNext=0;miniMap.hidden=!open;mapTab.setAttribute('aria-expanded',String(open));mapTab.setAttribute('aria-label',open?'Fechar minimapa':'Abrir minimapa');
 if(open)document.body.dataset.miniMap='open';else delete document.body.dataset.miniMap;
}
function chooseMapGoal(id){openFarmMap().setGoal(id);miniNext=0;showFarmMap();}
function showFarmMap(){
 const m=openFarmMap(),me=mapPlayer();if(!me)return;
 m.survey();showPanel('Mapa');panel.dataset.map='1';
 const page=document.createElement('div'),canvas=document.createElement('canvas'),side=document.createElement('div');
 page.className='map-page';canvas.width=canvas.height=620;canvas.setAttribute('aria-label','Mapa da região');side.className='map-places';
 page.append(canvas,side);panelBody.append(page);
 const view=m.draw(canvas,{span:Math.max(world.W,world.H),whole:true});
 canvas.onclick=e=>{
  const r=canvas.getBoundingClientRect(),k=620/r.width;if(!view)return;
  const q=view.cell((e.clientX-r.left)*k,(e.clientY-r.top)*k),near=mapPlaces().map(p=>({p,d:mapDistance(p,q)})).sort((a,b)=>a.d-b.d)[0];
  if(near?.d<11)chooseMapGoal(near.p.id);
 };
 const tip=document.createElement('p');tip.textContent=m.goal?'A seta na aba do mapa aponta para o destino.':'Toque num lugar para a seta mostrar o caminho.';side.append(tip);
 for(const p of mapPlaces().sort((a,b)=>Number(a.kind==='vehicle')-Number(b.kind==='vehicle')||mapDistance(a,me)-mapDistance(b,me))){
  const on=m.goal===p.id,b=button('',()=>chooseMapGoal(p.id)),dot=document.createElement('i'),name=document.createElement('span'),far=document.createElement('small'),[color,letter]=MAP_LOOK[p.kind];
  dot.style.background=color;dot.textContent=letter;name.textContent=p.name;far.textContent=on?'Destino · '+distanceText(mapDistance(p,me)):distanceText(mapDistance(p,me));
  b.setAttribute('aria-pressed',String(on));b.append(dot,name,far);side.append(b);
 }
}
function updateMiniMap(now){
 const me=!isCoop&&!panel.open&&campArrival!=='cinematic'&&mode!=='map'?mapPlayer():null;
 mapTab.hidden=!me;miniMap.hidden=!me||!miniOpen;
 if(!me||now<miniNext)return;
 miniNext=now+90;
 // O cartão do tutorial ocupa o mesmo canto e muda de altura com o texto: a aba fica logo abaixo dele.
 const card=el('careerGuide'),below=card.hidden?0:card.getBoundingClientRect().bottom;
 const top=below>82?Math.round(below+8)+'px':'';
 if(top!==mapTop){mapTop=top;document.body.style.setProperty('--map-top',top);}
 const goal=farmMap?.target(),away=goal?mapDistance(goal,me):0;
 if(farmMap?.goal&&!goal)farmMap.setGoal(null);
 if(goal&&away<ARRIVE){vehicleQuickNotice('Você chegou: '+goal.name+'.');farmMap.setGoal(null);}
 const guide=farmMap?.goal?goal:null,arrow=el('mapTabArrow');
 el('mapTabMap').style.display=guide?'none':'';arrow.style.display=guide?'block':'none';
 if(guide)el('mapTabIcon').style.transform='rotate('+Math.round(guideAngle(me,me.heading,guide)*180/Math.PI)+'deg)';else el('mapTabIcon').style.transform='';
 uiText(el('mapTabLabel'),guide?distanceText(away):miniOpen?'Fechar':'Mapa');
 if(!miniOpen)return;
 const m=openFarmMap();if(now>=surveyNext){surveyNext=now+4000;m.survey();}
 m.draw(miniMapCanvas,{span:62});
 uiText(el('miniMapNote'),guide?guide.name+' · '+distanceText(away):'Toque para ver tudo');uiText(el('miniMapClock'),dayClock?hourText(dayClock.hour):'');
}
function boardNearbyVehicle(){
 if(panel.open||mode==='map')return;
 if(mode!=='walk'){
  const before=mode;exitOperation();
  if(mode===before)vehicleQuickNotice(exitNoticeUntil>last?exitNotice:el('operationInfo').textContent);
  updateBoardButton();return;
 }
 if(!walk)return;
 const interaction=nearbyBoardable(walkingVehicles(),walk.x,walk.z,.85,true);if(!interaction)return;
 const id=interaction.id;
 if(interaction.repairable){
  // Sandbox repairs are free, as in the Vehicles repair menu. No relocation
  // or resetting cargo, terrain or arm geometry/state; repaired chassis can
  // be boarded on the next tap.
  if(fleetDamage?.repair(id)){syncFleetDamage();save();vehicleQuickNotice(vehicleName(id)+' reparado. Toque em Entrar.');}
  updateBoardButton();return;
 }
 walkingTouch.reset();keys.clear();handActive=false;boardUnit(id);
 updateBoardButton();
}
function quickDetach(index=0){
 if(panel.open)return;
 const option=detachableOptions()[index];if(!option)return;
 if(option.kind==='medium'){fabHitch();return;}
 if(option.kind==='compact'){
  if(Math.abs(compactHaul.pose.speed??0)>.24||compactTipTime>0){vehicleQuickNotice('Pare o trator antes de desengatar.');return;}
  if(compactRack.attached&&compactRack.lowered)compactRack.raise();
  smallHitch();vehicleQuickNotice(el('operationInfo').textContent);
 }else if(option.kind==='large'){
  if(Math.abs(tractorDrive.pose.speed??0)>.24){vehicleQuickNotice('Pare o trator antes de desengatar.');return;}
  if(towing.cable){vehicleQuickNotice('Solte o cabo antes de desengatar.');return;}
  if(largeRack.lowered)largeRack.raise();
  applyLargeHitch();vehicleQuickNotice(el('operationInfo').textContent);
 }else if(option.kind==='loader'){
  applyLoaderHitch();vehicleQuickNotice(el('operationInfo').textContent);
 }else if(option.kind==='meca'){
  if(aux.controller.jumping||aux.grip.held){vehicleQuickNotice('Aguarde o salto ou solte a carga antes de retirar o implemento.');return;}
  if(aux.grip.attachment==='fire')toggleMecaFireEquip();else if(aux.grip.attachment==='vortex')toggleMecaVortexEquip();else if(aux.grip.attachment==='saw')toggleMecaSawEquip();else toggleMecaEquip();
  vehicleQuickNotice(option.name+' retirada.');
 }
 updateBoardButton();
}
// Poço perto do campo, fora do caminho de máquinas, balcões e da cabana. Fica gravado com os outros locais.
function placeCampaignWell(field){
 const old=campSites.well,solid=q=>{const i=world.idx(q.x,q.z);return world.agroSolids.has(i)||!!logistics?.exists(i);};
 const keep=old&&Number.isInteger(old.x)&&Number.isInteger(old.z)&&world.idx(old.x,old.z)>=0&&!farm.contains(world.idx(old.x,old.z))&&!solid(old);
 if(!keep){
  const c=field?{x:field.x+(field.width-1)/2,z:field.z+(field.depth-1)/2}:map.spawn;
  const reach=8+Math.ceil(Math.max(field?.width??0,field?.depth??0)/2);
  const apart=[[campSites.mill,2.7],[campSites.shop,3.2],[campSites.market,2.7],[campHome,5],[compactYard,4.5],[campWalker,1.6],[campaignDockPoint(),2.4],
   ...walkingVehicles().map(v=>[v.pose,3])].filter(([q])=>q);
  let best=null,score=Infinity;
  for(let z=Math.round(c.z)-reach;z<=c.z+reach;z++)for(let x=Math.round(c.x)-reach;x<=c.x+reach;x++){
   const d=Math.hypot(x-c.x,z-c.z);
   if(d>=score||apart.some(([q,r])=>Math.hypot(q.x-x,q.z-z)<r)||!farm.check({x:x-1,z:z-1,width:3,depth:3}).ok)continue;
   let open=true;for(let b=-1;b<=1&&open;b++)for(let a=-1;a<=1&&open;a++)open=pedestrianClear(x+a,z+b);
   if(open){score=d;best={x,z};}
  }
  // Sem lugar livre, o regador se enche sozinho.
  if(!best){delete campSites.well;return;}
  campSites.well=best;
 }
 const {x,z}=campSites.well;
 addCampaignWell(scene,campSites.well);world.agroSolids.add(world.idx(x,z));env.refreshAgriculture({x:x-1,z:z-1,width:3,depth:3});
}
function walkingVehicleBlocked(x,z){
 if(fabContains(x,z,.16))return true;
 if(walkingVehicles().some(v=>vehicleCovers(v.id,v.pose,x,z,.18)))return true;
 return !!(compactMesh?.cart?.visible&&trailerOccupies(compactHaul?.trailer,x,z,.18))||
   !!(compactTools?.root.visible&&compactRack?.ownOccupies(x,z))||!!(largeTools?.root.visible&&largeRack?.ownOccupies(x,z));
}
function pedestrianClear(x,z){return canWalk(x,z)&&!walkingVehicleBlocked(x,z);}
function roamClear(x,z){return canRoam(x,z)&&!walkingVehicleBlocked(x,z);}
function safeWalkPose(p){
 if(roamClear(p.x,p.z))return p;
 for(let r=.25;r<=8;r+=.25)for(let i=0;i<24;i++){
  const a=i*Math.PI/12,x=p.x+r*Math.cos(a),z=p.z+r*Math.sin(a);
  if(pedestrianClear(x,z))return {...p,x,z};
 }
 return p;
}
function campLocateVehicle(id){
 if(walk)leave();
 closePanel();const p=campVehiclePose(id);
 if(p)viewAt(p.x,p.z,9);
 announce(p?(CAMP_FLEET[id]??campAux[id]?.spec).name+' no mapa. Use Caminhar e aproxime-se para entrar.':'Não há vaga de entrega neste ponto.',p?['Caminhar',()=>startWalk()]:null);
}
function campaignCatalog(note='',focus=null){
 if(!atVerts())return;
 const s=campaign.state();
 const list=vehicleScreen('Catálogo da concessionária',note||'Seu saldo: '+trialMoney(s.cash)+(verts?'. O veículo comprado fica na própria vaga do pátio.':'. As máquinas ficam no mapa depois da compra.'));
 for(const [id,d] of Object.entries(CAMP_FLEET).sort(([a],[b])=>Number(b===focus)-Number(a===focus))){
  if(campOwned(id)){
   if(!verts?.bayPose(id)){vehicleCard(list,d.name,'Comprado · '+d.help,()=>campLocateVehicle(id));continue;}
   offerMore(list,id,d);continue;
  }
  const label=d.name+' · '+trialMoney(d.price);
  const why=(!s.tractor?'Compre o trator pequeno primeiro. ':s.cash<d.price?'Faltam '+trialMoney(d.price-s.cash)+'. ':'')+d.help;
  vehicleCard(list,label,why,!saveLocked&&s.tractor&&s.cash>=d.price?()=>{
   if(!atVerts())return;
   if(verts?.bayPose(id)){const ok=buyOnLot(id);campaignCatalog(ok?soldNote(id):'Não deu para entregar '+d.name+'. Nenhum valor foi cobrado.');return;}
   const ok=campaign.buyVehicle(id,()=>prepareCampaignVehicle(id));
   if(ok){showLoadSpot();save();}
   campaignCatalog(ok?d.name+' entregue. Veja a posição no mapa.':'Não encontrei espaço seguro para entregar '+d.name+'. Nenhum valor foi cobrado.');
  }:null);
 }
 if(verts&&s.tractor)offerMore(list,'compact',{name:SET7_NAMES.compact,help:'Vem com a carretinha engatada.'});
 if(verts&&s.combine)offerMore(list,'combine',{name:SET7_NAMES.combine,help:'Com as plataformas de cereais e milho.'});
 if(verts&&fabPool){
  const tools=vehicleGroup('Implementos avulsos');
  for(const id of IMPLEMENT_IDS)offerMore(tools,id,IMPLEMENT_SHOP[id]);
 }
 panelBody.append(button('Voltar ao balcão',()=>campaignShop()));
}
function offerMore(list,id,d){
 const why=vertsWhyNot(id);
 vehicleCard(list,d.name+' · '+trialMoney(vertsPrice(id)),unitsNote(id)+(why?why+' ':'')+d.help,why?null:()=>{
  if(!atVerts())return;
  campaignCatalog(buyOnLot(id)?soldNote(id):'Não deu para entregar '+d.name+'. Nenhum valor foi cobrado.');
 });
}
function campToolsVisible(on){
 if(compactTools){compactTools.root.visible=on;}
}
function campTractorSpace(a,b){
 return !verts?.blocks(a.x,a.z,true)&&!verts?.blocks(b.x,b.z,true)&&
  !(campHome&&(houseBlocks(campHome,a.x,a.z,true)||houseBlocks(campHome,b.x,b.z,true)))&&
  !farm.at(Math.round(a.x),Math.round(a.z))&&!farm.at(Math.round(b.x),Math.round(b.z))&&
  !compactRack.movementBlock(a)&&!compactRack.occupies(b.x,b.z)&&
  [campSites.mill,campSites.shop,campSites.market,campWalker,compactYard].every(q=>!q||
   (Math.hypot(a.x-q.x,a.z-q.z)>2&&Math.hypot(b.x-q.x,b.z-q.z)>2));
}
function campaignVehicles(){
 const s=campaign.state();
 if(walk&&verts?.inside(walk.x,walk.z)){campaignShop();return;}
 showPanel('Veículos');panel.dataset.vehicles='';
 lines(s.tractor||campAux.old||campAux.bicycle?'Suas máquinas ficam no mapa. Aproxime-se a pé para entrar.':'Você ainda não tem veículos. Venda a colheita no Mercado Agrícola para comprar o primeiro.');
 if(verts){const town=vehicleGroup('Concessionária e oficina');vehicleCard(town,'Verts','Ver exposição e traçar caminho.',()=>campaignLocate('shop'));if(shed)vehicleCard(town,'Oficina agrícola','Lavar, revisar, vender ou desmontar máquinas. Traçar caminho.',()=>campaignVisit('workshop'));}
 const ids=Object.keys(CAMP_FLEET),owned=ids.filter(campOwned),shop=()=>campaignLocate('shop');
 const mine=s.tractor||campAux.old||campAux.bicycle?vehicleGroup('Minhas máquinas'):null;
 if(campAux.old){const near=campNearVehicle('old');vehicleCard(mine,OLD_TRACTOR.name,near?'Pronto para entrar.':'Ao lado da cabana · mostrar no mapa',near?()=>startAux('old'):()=>campLocateVehicle('old'));}
 if(campAux.bicycle){const near=campNearVehicle('bicycle');vehicleCard(mine,BICYCLE.name,near?'Pronta para pedalar.':BICYCLE.help+' Mostrar no mapa.',near?()=>startAux('bicycle'):()=>campLocateVehicle('bicycle'));}
 if(s.tractor){
  const near=campNear(compactHaul.pose,2.6);
  vehicleCard(mine,SET7_NAMES.compact,near?'Pronto para entrar.':'Mostrar posição no mapa',near?()=>startCompact():()=>campaignLocate('tractor'));
  if(s.combine)vehicleCard(mine,SET7_NAMES.combine,farm.get(starterId)?'Estacionada · aproxime-se a pé para entrar.':'Demarque e selecione um campo antes de cultivar.',farm.get(starterId)?(campNear(lastManualCombine,2.45)?()=>startDrive(starterId,'harvest'):()=>campaignLocate('combine')):campaignFields);
  for(const id of owned){
   const resume=id==='plane'&&planeState&&!planeState.ground;
   vehicleCard(mine,CAMP_FLEET[id].name,resume?'Retomar voo':CAMP_FLEET[id].help,()=>resume||campNearVehicle(id)?campStart(id):campLocateVehicle(id));
  }
 }
 for(const q of spares?.list??[]){
  const near=!!walk&&vehicleDistance(q.uid,q.pose,walk.x,walk.z)<=1.1;
  vehicleCard(mine,vehicleName(q.uid)+' · outra unidade',spareNote(q)+(near?'Pronto para entrar.':'Mostrar posição no mapa'),near?()=>boardUnit(q.uid):()=>{if(walk)leave();closePanel();viewAt(q.pose.x,q.pose.z,9);announce(vehicleName(q.uid)+' no mapa. Use Caminhar e aproxime-se para entrar.',['Caminhar',()=>startWalk()]);});
 }
 if(fabPool?.items.length){
  const tools=vehicleGroup('Meus implementos');
  for(const item of fabPool.items){
   const at=item.parked??item.holder?.pose;
   vehicleCard(tools,implementNames[item.id],item.holder?'No engate: '+item.holder.spec.name:'Mostrar posição no mapa',at?()=>{if(walk)leave();closePanel();viewAt(at.x,at.z,9);announce(implementNames[item.id]+' no mapa. Chegue de ré com um trator médio ou grande.',['Caminhar',()=>startWalk()]);}:null);
  }
 }
 const sale=vehicleGroup('À venda na concessionária');
 if(s.tractor&&verts)vehicleCard(sale,'Mais unidades e implementos avulsos','Compre outro veículo do mesmo modelo, arado, semeadeira ou adubadora.',shop);
 if(!s.tractor)vehicleCard(sale,SET7_NAMES.compact,trialMoney(FIRST_TRACTOR_PRICE)+' · Primeira compra',shop);
 if(!s.combine)vehicleCard(sale,SET7_NAMES.combine,trialMoney(FIRST_COMBINE_PRICE)+(s.tractor?' · Ver concessionária':' · Libera depois do trator pequeno'),s.tractor?shop:null);
 for(const id of ids)if(!owned.includes(id))vehicleCard(sale,CAMP_FLEET[id].name,trialMoney(CAMP_FLEET[id].price)+(s.tractor?' · Ver concessionária':' · Libera depois do trator pequeno'),s.tractor?shop:null);
}

function viewAt(x,z,span=13){
 orbit.enabled=true;orbit.target.set(x,0,z);
 camera.position.set(x+span*.48,span,z+span*.63);camera.lookAt(orbit.target);orbit.update();
}
function goHome(){
 const p=farm.get(starterId)??farm.list()[0];
 if(p){const span=Math.max(9,Math.max(p.width,p.depth)/Math.min(1,camera.aspect))*1.25;viewAt(p.x+(p.width-1)/2,p.z+(p.depth-1)/2,span);}
 else viewAt(map.starter.x+3.5,map.starter.z+3.5);
}
const gestureGroundA=new T.Vector3(),gestureGroundB=new T.Vector3(),gestureOffset=new T.Vector3(),gestureSphere=new T.Spherical();
function groundAtScreen(x,y,out){
 const rect=renderer.domElement.getBoundingClientRect();
 pointer.set((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2);
 camera.updateMatrixWorld();ray.setFromCamera(pointer,camera);
 return ray.ray.intersectPlane(groundPlane,out);
}
function mapPoint(x,y){
 if(!groundAtScreen(x,y,hit))return null;
 const ix=Math.round(hit.x),iz=Math.round(hit.z);return world.idx(ix,iz)<0?null:{x:ix,z:iz};
}
function translateMap(delta){
 if(delta.length()>80)return;
 const dx=Math.max(0,Math.min(world.W-1,orbit.target.x+delta.x))-orbit.target.x,
  dz=Math.max(0,Math.min(world.H-1,orbit.target.z+delta.z))-orbit.target.z;
 orbit.target.x+=dx;orbit.target.z+=dz;camera.position.x+=dx;camera.position.z+=dz;orbit.update();
}
function panMap(before,after){
 const a=groundAtScreen(before.x,before.y,gestureGroundA),b=groundAtScreen(after.x,after.y,gestureGroundB);
 if(a&&b)translateMap(a.sub(b));
}
function transformMap(before,after,kind){
 const delta=gestureDelta(before,after,kind);if(!delta)return;
 const anchor=kind==='navigate'?groundAtScreen(before.x,before.y,gestureGroundA):null;
 gestureSphere.setFromVector3(gestureOffset.copy(camera.position).sub(orbit.target));
 gestureSphere.phi=Math.max(orbit.minPolarAngle,Math.min(orbit.maxPolarAngle,gestureSphere.phi+delta.phi));
 gestureSphere.theta+=delta.theta;
 gestureSphere.radius=Math.max(orbit.minDistance,Math.min(orbit.maxDistance,gestureSphere.radius*delta.zoom));
 camera.position.copy(orbit.target).add(gestureOffset.setFromSpherical(gestureSphere));orbit.update();
 if(anchor){const now=groundAtScreen(before.x,before.y,gestureGroundB);if(now)translateMap(anchor.sub(now));}
}
function setMark(on){
 if(on)closeLands();
 if(on&&buildType)endLogisticsBuild();
 if(on)trialFocus=null;
 if(on)setQuickMenu(false);
 if(noticeUntil!==Infinity)hideNotice();marking=on;corner=null;draft=null;preview.visible=false;el('draft').hidden=true;el('fieldMarkGuide').hidden=!on;if(on)uiText(el('fieldMarkStep'),'1/2 · Toque no primeiro canto');
 el('mark').setAttribute('aria-pressed',String(on));
 uiText(hint,on?'Toque em dois cantos para demarcar o terreno.':defaultHint);
}
function inspectHolidayAt(x,z,r=1.4){
 const i=holiday?.near(x,z,r)??-1;if(i<0)return false;
 const info=holiday.inspect(i);
 showPanel(info.title);
 if(i<3){
  lines(info.message,info.hint,'Fragmentos encontrados: '+info.count+'/3');
  panelBody.append(button('Guardar recado',()=>{save();closePanel();}));save();
 }else if(info.opened){
  lines('A entrega chegou. Feliz Natal, Seti e toda a turma do FABRIK!','Que cada nova ideia encontre um caminho. Obrigado por construir esse mundo, um passo de cada vez. — Toff');
  if(holidayBadge)panelBody.append(button(holiday.badge?'Retirar a lembrança do MECA':'Levar uma lembrança para o MECA',()=>{
   holidayBadge.visible=holiday.toggleBadge();save();inspectHolidayAt(x,z,r);
  }));
  panelBody.append(button('Voltar à paisagem',closePanel));
 }else if(info.ready){
  lines('As três partes da estrela estão reunidas. O pacote finalmente pode ser aberto.');
  panelBody.append(button('Abrir a entrega especial',()=>{if(holiday.reveal()){save();holidayVisual.update(0,null);}inspectHolidayAt(x,z,r);}));
 }else{
  lines('A remessa aguarda os três fragmentos dourados. Você encontrou '+info.count+' de 3.','Os pequenos marcos da floresta guardam os recados.');
  panelBody.append(button('Continuar procurando',closePanel));
 }
 return true;
}
function setupHoliday(saved){
 if(!isSandbox)return;
 const free=(p,r)=>{
  const h=earth.height(p.x,p.z);
  for(const dx of [-r,0,r])for(const dz of [-r,0,r]){
   const x=p.x+dx,z=p.z+dz,i=world.idx(Math.round(x),Math.round(z));
   if(i<0||!canWalk(x,z)||farm.contains(i)||Math.abs(earth.height(x,z)-h)>.30||verts?.yard(x,z,2)||fleetTargets().some(t=>t.contains(x,z))||onAirstrip(airstrip,x,z)||circuitAt(raptorCircuit,x,z).track)return false;
  }
  return true;
 };
 const sites=holidayLayout(world.W,world.H,map.spawn,free,saved?.sites);
 if(!sites)return;
 holiday=createHoliday(sites,saved);holidayVisual=createHolidayVisual(scene,holiday,earth.height);
 holidayBadge=addHolidayMecaDecoration(campAux.meca?.visual.body);if(holidayBadge)holidayBadge.visible=holiday.badge;
}
// Same catalogue and direction convention as FABRIK 3D, with Agro-native saves.
// Pedras, grama e arbustos não impedem a obra: somem sob a estrutura.
function structureCovers(x,z,r=0){
 if(marketView?.yard(x,z,r)||shed?.yard(x,z,r))return true;
 if(verts?.yard(x,z,r))return true;
 const mill=isCampaign?null:millTrial?.state().mill;
 if(!logistics?.owners.size&&!mill)return false;
 const X=Math.round(x),Z=Math.round(z);
 for(let b=Z-1;b<=Z+1;b++)for(let a=X-1;a<=X+1;a++){
  if(!logistics?.exists(world.idx(a,b))&&!(mill?.x===a&&mill?.z===b))continue;
  if(Math.hypot(Math.max(0,Math.abs(x-a)-.5),Math.max(0,Math.abs(z-b)-.5))<=r)return true;
 }
 return false;
}
const LAND_REASON='Esta terra não é sua. Compre o lote em Menu → Terras.';
const landCheck=q=>{const c=farm.check(q);return c.ok&&lands&&!lands.covers(q)?{ok:false,reason:LAND_REASON}:c;};
function openLands(){
 if(!lands)return;
 if(mode==='walk')leave();
 if(mode!=='map')return;
 closePanel();endLogisticsBuild();setMark(false);setQuickMenu(false);hideNotice();
 landView=true;landPick=-1;el('landBar').hidden=false;drawLands();
 const all=lands.owned().map(lands.info),x0=Math.min(...all.map(q=>q.x)),z0=Math.min(...all.map(q=>q.z)),x1=Math.max(...all.map(q=>q.x+q.width)),z1=Math.max(...all.map(q=>q.z+q.depth));
 // Enquadra a fazenda e os vizinhos à venda.
 const span=Math.min(120,(Math.max(x1-x0,z1-z0)+20)/Math.min(1,camera.aspect));
 // Um pouco acima do centro, para a barra não cobrir.
 viewAt((x0+x1)/2+span*.12,(z0+z1)/2+span*.16,span);
}
function closeLands(){
 if(!landView)return;
 landView=false;landPick=-1;el('landBar').hidden=true;landsVisual?.render();
}
function drawLands(){
 const q=lands.info(landPick),cash=campaign.state().cash,buy=el('landBuy'),n=lands.owned().length;
 landsVisual?.render(landPick);
 uiText(el('landTitle'),q?q.name+(q.owned?' · seu':q.forSale?' · à venda':''):'Suas terras · '+n+(n===1?' lote':' lotes'));
 uiText(el('landNote'),!q?'Verde é seu, amarelo está à venda. Toque num lote. Saldo: '+trialMoney(cash)+'.':
  q.owned?'Você pode demarcar campos e construir aqui.':!q.forSale?'Compre antes um lote vizinho a ele.':
  q.useful+' células livres de água, estrada e reserva. '+(cash<q.price?'Faltam '+trialMoney(q.price-cash)+'.':'Saldo: '+trialMoney(cash)+'.'));
 buy.hidden=!q?.forSale;buy.disabled=!q||cash<q.price||saveLocked;
 if(q)uiText(buy,'Comprar · '+trialMoney(q.price));
}
function buyLand(){
 if(!landView||saveLocked)return;
 const r=lands.buy(landPick,campaign);
 if(r.ok)save();
 drawLands();
 uiText(el('landNote'),r.ok?'Lote comprado! Já pode demarcar campos e construir nele. Saldo: '+trialMoney(campaign.state().cash)+'.':r.reason);
}
// Uma célula a cada 2 s por aspersor.
const SPRINKLER_TICKS=5;
const logisticsFree=i=>!logisticsBlock(i);
// Só o aspersor pode ficar dentro de um campo: as outras peças são sólidas.
function logisticsBlock(i,type=null){
 const inField=isFlush(type)&&farm.contains(i);
 if(i>=0){const {x,z}=world.coords(i);if(verts?.yard(x,z,.49))return 'Área da concessionária Verts.';if(shed?.yard(x,z,.49))return 'Área da oficina agrícola.';if(headerObstacle(x,z,.45))return 'Retire a plataforma da colheitadeira.';}
 if(i>=0&&marketView){const q=world.coords(i);if(marketView.yard(q.x,q.z,.49))return 'Área do Mercado Agrícola.';}
 if(i<0)return 'Fora do mapa.';
 if(farm.contains(i)&&!inField)return 'Há uma plantação aqui.';
 if(world.waterAt(i))return 'Há água aqui.';
 if(world.publicRoads.mask[i])return 'Há uma estrada aqui.';
 if(world.land[i]!=null||world.protectedCells.has(i))return 'Área reservada do mapa.';
 const {x,z}=world.coords(i);
 if(lands&&!lands.owns(x,z))return LAND_REASON;
 if(walkingVehicleBlocked(x,z))return 'Retire o veículo deste lugar.';
 if(sandboxTrees?.blocks(x,z,.5,env?.treePresent))return 'Há uma árvore ou tronco aqui. Derrube, retire ou escolha outro lugar.';
 if(world.agroSolids.has(i))return 'Já existe uma construção aqui.';
 if(inField)return ''; // A demarcação já garantiu terreno livre.
 return logisticsClear(i,x,z)?'':'Área indisponível: precisa ser plana e longe de outras construções.';
}
function logisticsClear(i,x,z){
 if(!farm.check({x,z,width:1,depth:1}).ok||worksBlocked(i,x,z)||campHome&&houseBlocks(campHome,x,z,true))return false;
 if([campSites?.mill,campSites?.shop,campSites?.market,...trialStops].some(q=>q&&Math.hypot(q.x-x,q.z-z)<1.5)||onAirstrip(airstrip,x,z))return false;
 if((riverTrial?.depth(x,z)??0)>.05)return false;
 const h=earth.height(x,z);
 return [[-.5,-.5],[-.5,.5],[.5,-.5],[.5,.5]].every(([dx,dz])=>Math.abs(earth.height(x+dx,z+dz)-h)<.12);
}
// O mesmo saldo paga veículos, encomendas e obras, em cada modo.
const wallet=()=>isCampaign?campaign:millTrial;
const pieceCost=id=>BUILD_COST[id]*(id==='tunnel'?2:1);
let buildMissing=0;
function removeLogistics(i){
 const r=logistics.remove(i,n=>wallet().receiveBonus(n)===n);
 if(!r.ok){lines(r.reason);return;}
 refreshLogisticsCells(r.used);closePanel();
 const text=r.back?'Removido. '+trialMoney(r.back)+' de volta.':'Removido.';
 if(buildType)uiText(el('logisticsNote'),text+' Toque em outra peça.');else announce(text);
}
const refundText=i=>{const n=logistics.refundOf(i);return n?' · devolve '+trialMoney(n):'';};
function openLogisticsBuild(){
 if(mode!=='map'||saveLocked)return;
 endLogisticsBuild();setMark(false);showPanel('Construção');
 lines('Escolha uma peça e marque o local no mapa. Saldo: '+trialMoney(wallet().state().cash)+'.','Mover e girar é grátis. Ao remover, você recebe de volta o que pagou.');
 const detail={belt:' · transportar produtos',split:' · dividir em duas saídas',merge:' · reunir duas linhas',tunnel:' · entrada e saída a 2–6 células',mill:' · trigo em farinha ou milho em fubá',press:' · canola em óleo',silo:' · armazenar grãos e alimentar esteiras',depot:' · armazenar produtos e alimentar esteiras',sprinkler:' · rega sozinho a lavoura em volta; pode ficar dentro do campo'};
 const groups={'Transporte':['belt','split','merge','tunnel'],'Processamento':['mill','press'],'Armazenamento':['silo','depot'],...(isCampaign?{'Irrigação':['sprinkler']}:{})},placed=new Set(Object.values(groups).flat());
 const others=Object.keys(LOGISTICS).filter(id=>!placed.has(id)&&(id!=='sprinkler'||isCampaign));if(others.length)groups.Outros=others;
 for(const [title,ids] of Object.entries(groups)){
  const row=panelGroup(title);for(const id of ids)row.append(button(LOGISTICS[id]+' · '+trialMoney(pieceCost(id))+(id==='belt'?' por célula':id==='tunnel'?' o par':'')+(detail[id]??''),()=>beginLogisticsBuild(id)));
 }
 panelGroup('Editar').append(button('Mover ou girar estrutura',()=>beginLogisticsBuild('move')),button('Remover estrutura',()=>beginLogisticsBuild('remove')));
}
function beginLogisticsBuild(type){
 closeLands();closePanel();setMark(false);setQuickMenu(false);buildType=type;buildMove=null;buildStart=null;buildPoints=[];buildPlan=null;
 el('logisticsBar').hidden=false;drawLogisticsDraft();
}
function beginLogisticsMove(i){
 beginLogisticsBuild('move');pickLogisticsMove(i);
}
function pickLogisticsMove(i){
 let id=logistics.owner(i),m=logistics.at(i);if(!m)return;
 if(m.type==='tunnel'&&m.role==='out'){id=m.link;m=logistics.at(id);}
 buildMove=id;buildDir=m.dir;buildFlip=m.flip;buildPoints=[world.coords(id)];drawLogisticsDraft();
}
function turnLogistics(){
 const type=buildMove===null?buildType:logistics.at(buildMove)?.type,p=buildPoints[0],dir=(buildDir+1)%4;
 if(p&&buildPoints.length===1&&type!=='belt'){
  const spots=turnOrigins(type,p,buildDir,buildFlip);
  const fits=q=>(buildMove===null?logistics.plan(type,[q],dir,buildFlip):logistics.planMove(buildMove,q,dir,buildFlip)).ok;
  buildPoints=[spots.find(fits)??spots[0]];
 }
 buildDir=dir;drawLogisticsDraft();
}
function endLogisticsBuild(){
 buildMove=null;buildType=null;buildStart=null;buildPoints=[];buildPlan=null;
 buildMissing=0;el('logisticsBar').hidden=true;logisticsView?.clearPreview();
}
const sprinklerText=p=>{const n=farm.sprinklerCover(p.x,p.z);return n?'Alcança '+n+' células de lavoura.':'Nenhuma lavoura no alcance.';};
// O aspersor desce quando o fazendeiro ou um veículo está em cima dele. Quem está
// sendo dirigido ganha folga para o implemento atrás e a plataforma na frente.
function sprinklerTraffic(x,z){
 const near=(p,r)=>!!p&&Math.hypot(p.x-x,p.z-z)<r;
 if(mode==='walk'&&near(walk,.5))return true;
 if(mode!=='map'&&mode!=='walk'&&mode!=='plane'&&(near(tractorState(),3.3)||near(mode==='compact'&&compactHaul?.attached?compactHaul.trailer:null,2.4)))return true;
 return walkingVehicleBlocked(x,z);
}
const syncSprinklers=()=>farm.setSprinklers(isCampaign?logistics.sprinklers():[]);
function drawLogisticsDraft(){
 if(!buildType)return;
 buildMissing=0;
 const moving=buildType==='move',type=moving?logistics.at(buildMove)?.type:buildType;
 const label=moving?'Mover'+(type?' · '+LOGISTICS[type]:''):LOGISTICS[buildType]??'Remover';
 uiText(el('logisticsKind'),label);
 el('logisticsRotate').hidden=!['belt','split','merge','mill','press','silo','depot',...(moving?['tunnel']:[])].includes(type);
 el('logisticsMirror').hidden=!['split','merge','silo'].includes(type);
 uiText(el('logisticsConfirm'),moving?'Aplicar':'Construir');
 uiText(el('logisticsRotate'),'Girar '+['→','↓','←','↑'][buildDir]);
 el('logisticsConfirm').disabled=false;el('logisticsConfirm').hidden=buildType==='remove'||!buildPoints.length;
 if(buildType==='remove'){uiText(el('logisticsNote'),'Toque na peça que deseja remover.');return;}
 if(moving){
  if(!type){buildMove=null;buildPoints=[];uiText(el('logisticsNote'),'Toque na estrutura que deseja mover ou girar.');logisticsView.clearPreview();el('logisticsConfirm').hidden=true;return;}
  const m=logistics.at(buildMove),from=world.coords(buildMove),p=buildPoints[0];
  const same=p.x===from.x&&p.z===from.z&&buildDir===m.dir&&buildFlip===m.flip;
  buildPlan=logistics.planMove(buildMove,p,buildDir,buildFlip);
  el('logisticsConfirm').disabled=same||!buildPlan.ok;
  uiText(el('logisticsNote'),same?(type==='sprinkler'?'Toque no novo lugar.':'Toque no novo lugar ou use Girar.'):buildPlan.ok?(type==='sprinkler'?sprinklerText(p)+' Toque em Aplicar.':'O conteúdo vai junto. Toque em Aplicar.'):buildPlan.reason);
  logisticsView.showPreview(buildPlan.entries??[],buildPlan.ok,buildPoints);return;
 }
 if(!buildPoints.length){
  uiText(el('logisticsNote'),buildType==='belt'||buildType==='tunnel'?'1/2 · Toque no início.':buildType==='sprinkler'?'Toque na lavoura ou perto dela.':'Toque na célula da estrutura.');
  logisticsView.clearPreview();return;
 }
 buildPlan=logistics.plan(buildType,buildPoints,buildDir,buildFlip);
 const price=buildPlan.ok?buildCost(buildPlan.entries):0,missing=Math.max(0,price-wallet().state().cash);
 buildMissing=missing&&price;
 el('logisticsConfirm').disabled=!buildPlan.ok||missing>0;
 const awaiting=buildType==='tunnel'&&buildPoints.length===1;
 el('logisticsConfirm').hidden=awaiting;
 uiText(el('logisticsNote'),awaiting?'2/2 · Toque na saída (2–6 células).':missing?'Custa '+trialMoney(price)+' · Faltam '+trialMoney(missing)+'.':buildPlan.ok?trialMoney(price)+' · '+(buildType==='belt'&&buildPoints.length===1?'2/2 · Toque no fim da linha ou confirme uma peça.':(buildType==='sprinkler'?sprinklerText(buildPoints[0])+' Confirme para construir.':buildPlan.used.length+' células · Confirme para construir.')) : buildPlan.reason);
 logisticsView.showPreview(buildPlan.entries??[],buildPlan.ok&&!missing,buildPoints);
}
function logisticsTap(p){
 if(buildType==='remove'){const i=world.idx(p.x,p.z);if(!logistics.at(i)){uiText(el('logisticsNote'),'Nenhuma peça aqui.');return;}inspectLogistics(i,true);return;}
 if(buildType==='move'&&buildMove===null){
  const i=world.idx(p.x,p.z);if(logistics.at(i))pickLogisticsMove(i);else uiText(el('logisticsNote'),'Nenhuma estrutura aqui.');return;
 }
 if(buildType==='belt'||buildType==='tunnel'){
  if(!buildStart||buildPoints.length>1){buildStart=p;buildPoints=[p];}
  else if(buildType==='tunnel')buildPoints=[buildStart,p];
  else {
   // The official FABRIK path planner, using a read-only Agro placement facade.
   const core={grid:world.grid,W:world.W,idx:world.idx,coords:world.coords,plan:(_type,x,z)=>({ok:logisticsFree(world.idx(x,z))}),previewBeltPath:path=>({ok:logistics.plan('belt',path,buildDir).ok,tunnels:[]}),canConnectOutput:()=>false,canConnectInput:()=>false};
   buildPoints=planBeltRoute(core,[buildStart],p,true);
  }
 }else buildPoints=[p];
 drawLogisticsDraft();
}
function refreshLogisticsCells(cells){
 for(const i of cells){const p=world.coords(i);env.refreshAgriculture({x:p.x-1,z:p.z-1,width:3,depth:3});}
 syncSprinklers();logisticsView.sync();save();
}
function commitLogistics(){
 if(!buildType||buildType==='remove'||!buildPlan?.ok||saveLocked)return;
 if(buildType==='move'){
  const r=logistics.move(buildMove,buildPoints[0],buildDir,buildFlip);if(!r.ok){drawLogisticsDraft();return;}
  refreshLogisticsCells(r.used);buildMove=null;buildPoints=[];buildPlan=null;drawLogisticsDraft();
  uiText(el('logisticsNote'),'Pronto! Toque em outra estrutura ou em Sair.');return;
 }
 const p=logistics.build(buildType,buildPoints,buildDir,buildFlip,n=>wallet().spendCash(n));
 if(!p.ok){drawLogisticsDraft();return;}
 refreshLogisticsCells(p.used);buildStart=null;buildPoints=[];buildPlan=null;drawLogisticsDraft();
 uiText(el('logisticsNote'),'Construído! Saldo: '+trialMoney(wallet().state().cash)+'. Toque no mapa para construir outra peça.');
}
const logisticStock=k=>Object.hasOwn(LOGISTICS_CROPS,k)?farm.baggedCrops()[k]??0:(isCampaign?campaign:millTrial).productStock(k);
const takeLogisticStock=(k,n)=>Object.hasOwn(LOGISTICS_CROPS,k)?farm.takeBags(k,n):(isCampaign?campaign:millTrial).takeProduct(k,n);
const receiveLogisticStock=(k,n)=>Object.hasOwn(LOGISTICS_CROPS,k)?farm.returnBags(k,n):(isCampaign?campaign:millTrial).receiveProduct(k,n);
function inspectStorage(i,removing=false){
 const m=logistics.at(i),info=logistics.storageInfo(i);
 if(!info)return;
 const owner=logistics.owner(i),origin=world.coords(owner),inCell=world.coords(logistics.near(owner,(m.dir+2)%4)),outCell=world.coords(logistics.near(logistics.outputCell(owner,m),m.dir));
 showPanel(LOGISTICS[m.type]);lines('Capacidade: '+info.total+' / '+info.capacity+' unidades.',
  '🔵 Entrada: '+inCell.x+', '+inCell.z+' · 🟠 Saída: '+outCell.x+', '+outCell.z,
  m.type==='silo'?'Recebe trigo, milho e canola. Traga os grãos ou descarregue a carretinha na moega.':'Recebe grãos, farinha, fubá e óleo embalado. O caminhão carrega farinha, fubá e óleo direto daqui.');
 const meter=document.createElement('progress');meter.max=info.capacity;meter.value=info.total;meter.setAttribute('aria-label','Ocupação do estoque');panelBody.append(meter);
 const kinds=Object.entries(LOGISTICS_ITEMS).filter(([k])=>m.type!=='silo'||Object.hasOwn(LOGISTICS_CROPS,k));
 inventoryRows(kinds.map(([k,name])=>[name,info.stock[k]??0]));
 if(!removing){
  lines('Saída '+(info.enabled?'automática ativa':'pausada')+'. O produto selecionado seguirá pela esteira laranja quando houver espaço.');
  const label=document.createElement('label');label.textContent='Produto a distribuir: ';
  const selector=document.createElement('select');selector.setAttribute('aria-label','Produto de saída');
  for(const [k,name] of [['all','Todos os produtos'],...kinds]){const o=document.createElement('option');o.value=k;o.textContent=name;selector.append(o);}
  selector.value=info.filter;selector.onchange=()=>{if(logistics.setStorageExport(i,selector.value,info.enabled))save();inspectStorage(i);};
  label.append(selector);panelBody.append(label);
  panelBody.append(button(info.enabled?'Pausar saída':'Ativar saída',()=>{if(logistics.setStorageExport(i,info.filter,!info.enabled))save();inspectStorage(i);}));
  lines('Transfira produtos entre seu inventário e o estoque:');
  for(const [k,name] of kinds){
   const available=logisticStock(k),amount=Math.min(available,info.capacity-info.total),stored=info.stock[k]??0;
   if(amount>0)panelBody.append(button('Guardar '+amount+' '+name,()=>{const n=logistics.store(i,k,amount,takeLogisticStock);if(n)save();inspectStorage(i);}));
   if(stored>0)panelBody.append(button('Retirar '+stored+' '+name,()=>{const n=logistics.withdraw(i,k,stored,receiveLogisticStock);if(n)save();inspectStorage(i);}));
  }
 }
 const remove=button('Remover '+LOGISTICS[m.type]+refundText(i),()=>removeLogistics(i));
 remove.disabled=info.total>0;panelBody.append(...(removing?[]:[button('Mover ou girar',()=>beginLogisticsMove(i))]),remove,button('Atualizar',()=>inspectStorage(i,removing)),button('Voltar',closePanel));
}
function inspectSprinkler(i,removing){
 showPanel('Aspersor');
 lines(sprinklerText(world.coords(i)),spraying?.has(logistics.owner(i))?'Regando agora.':'Parado: liga sozinho quando há planta seca no alcance.','Planta regada rende até 25% a mais. Regue uma vez por safra.','Ele desce para o chão quando você ou um veículo passa por cima.');
 if(!removing)panelBody.append(button('Mover',()=>beginLogisticsMove(i)));
 panelBody.append(button('Remover Aspersor'+refundText(i),()=>removeLogistics(i)),button('Voltar',closePanel));
}
function inspectLogistics(i,removing=false){
 const m=logistics.at(i);if(!m)return;
 if(isStorage(m.type)){inspectStorage(i,removing);return;}
 if(m.type==='sprinkler'){inspectSprinkler(i,removing);return;}
 showPanel(LOGISTICS[m.type]);
 const owner=logistics.owner(i),origin=world.coords(owner),processor=isProcessor(m.type);
 lines('Célula '+origin.x+', '+origin.z+' · Sentido '+['→','↓','←','↑'][m.dir]);
 if(processor){
  const inCell=world.coords(logistics.near(owner,(m.dir+2)%4)),outCell=world.coords(logistics.near(logistics.outputCell(owner,m),m.dir));
  const recipe=PROCESSING[m.type][m.recipe],input=logistics.at(logistics.near(owner,(m.dir+2)%4)),output=logistics.at(logistics.near(logistics.outputCell(owner,m),m.dir));
  lines('🔵 Entrada: '+inCell.x+', '+inCell.z+' · '+LOGISTICS_ITEMS[m.recipe], '🟠 Saída: '+outCell.x+', '+outCell.z+' · '+LOGISTICS_ITEMS[recipe.output],
   'Entrada '+(input?'com peça adjacente':'sem esteira')+' · Saída '+(output?'com peça adjacente':'sem esteira'));
  lines('Receita: 1 '+LOGISTICS_ITEMS[m.recipe]+' → 1 '+LOGISTICS_ITEMS[recipe.output]+'.',
    m.item?'Saída ocupada: '+LOGISTICS_ITEMS[m.item]:m.input?'Processando · '+(m.remaining*.4).toFixed(1)+' s restantes':'Aguardando insumos.');
  if(m.input&&m.item)lines('Entrada reservada: '+LOGISTICS_ITEMS[m.input]+' · aguarda esvaziar saída.');
 }else lines(m.item?'Material: '+LOGISTICS_ITEMS[m.item]:'Sem material no momento.');
 if(m.type==='tunnel'){const q=world.coords(m.link);lines((m.role==='in'?'Entrada':'Saída')+' · Outro terminal: '+q.x+', '+q.z);}
 if(!removing){
  if(processor){
   if(Object.keys(PROCESSING[m.type]).length>1)for(const [k,r] of Object.entries(PROCESSING[m.type])){
    const select=button('Produzir '+LOGISTICS_ITEMS[r.output],()=>{if(logistics.setRecipe(i,k))save();inspectLogistics(i);});
    select.disabled=m.recipe===k||!!m.input||!!m.item;panelBody.append(select);
   }
   lines('Conecte a esteira na entrada azul e na saída laranja. Também é possível abastecer e recolher manualmente.');
   if(m.input)panelBody.append(button('Recolher insumo '+LOGISTICS_ITEMS[m.input],()=>{if(logistics.takeInput(i,receiveLogisticStock))save();inspectLogistics(i);}));
  }else lines('Os produtos seguem automaticamente pelas esteiras conectadas. A moenda e a prensa recebem grãos e devolvem produtos pelas suas portas.');
  if(m.item){const item=m.item;panelBody.append(button('Recolher '+LOGISTICS_ITEMS[item],()=>{if(logistics.at(i)?.item===item&&logistics.take(i,receiveLogisticStock))save();inspectLogistics(i);}));}
  for(const [k,name] of Object.entries(LOGISTICS_ITEMS))if(logisticStock(k)>0&&(!processor||k===m.recipe)){
   const b=button('Colocar 1 '+name,()=>{if(logistics.feed(i,k,takeLogisticStock))save();inspectLogistics(i);});
   b.disabled=processor?!!m.input:!!m.item;panelBody.append(b);
  }
 }
 const remove=button('Remover '+(m.type==='tunnel'?'o par':'a peça')+refundText(i),()=>removeLogistics(i));remove.disabled=!!m.item||!!m.input||m.type==='tunnel'&&!!logistics.nodes.get(m.link)?.item;if(!removing)panelBody.append(button('Mover ou girar',()=>beginLogisticsMove(i)));panelBody.append(remove);
 panelBody.append(button('Atualizar',()=>inspectLogistics(i,removing)),button('Voltar',closePanel));
}
function mapTap(e){
 const p=mapPoint(e.clientX,e.clientY);if(!p)return;
 if(landView){landPick=lands.lotAt(p.x,p.z);drawLands();return;}
 if(buildType){logisticsTap(p);return;}
 if(logistics?.at(world.idx(p.x,p.z))){inspectLogistics(world.idx(p.x,p.z));return;}
 if(!marking&&inspectHolidayAt(p.x,p.z,.9))return;
 if(!marking&&verts?.yard(p.x,p.z)){if(isCampaign)campaignVisit('shop');else viewVerts();return;}
 if(isCampaign&&!marking){const found=farm.at(p.x,p.z);if(found)campaignField(found.id);return;}
 if(!marking){
  const trialPoint=trialPointAt(p.x,p.z,1.14);
  if(trialPoint){showTrial(trialPoint.kind);return;}
  if(raptorYard&&Math.hypot(p.x-raptorYard.x,p.z-raptorYard.z)<2.3){showRaptorSheet();return;}
  const found=farm.at(p.x,p.z);if(found)inspect(found.id);return;
 }
 if(!corner){corner=p;preview.visible=true;preview.position.set(p.x,.12,p.z);preview.scale.set(1,14,1);preview.material.color.setHex(0xffd153);preview.material.opacity=.75;uiText(el('fieldMarkStep'),'2/2 · Toque no canto oposto');uiText(hint,routeMark?'Agora toque no canto do outro lado.':'Agora toque no canto oposto.');return;}
 draft=plotRect(corner,p);corner=null;
 const c=landCheck(draft);
 preview.material.opacity=.35;preview.visible=true;preview.position.set(draft.x+(draft.width-1)/2,.065,draft.z+(draft.depth-1)/2);
 preview.scale.set(draft.width,1,draft.depth);preview.material.color.setHex(c.ok?0x99d57f:0xf07a54);
 el('draft').hidden=false;el('confirm').disabled=!c.ok;el('fieldMarkGuide').hidden=true;setQuickMenu(false);
 const neighbor=c.ok&&farm.adjacent(draft,starterId);
 uiText(el('confirm'),neighbor?'Ampliar':'Confirmar');
 uiText(el('draftText'),neighbor?'Campo '+neighbor.id+' · '+neighbor.area+' → '+(neighbor.area+draft.width*draft.depth)+' células':draft.width+' × '+draft.depth+' · '+(c.ok?'Terreno livre':c.reason));
}
function roadBuildAllowed(x,z){
 const i=world.idx(x,z);
 // Grade's larger protected margin preserves existing infrastructure.
 // The surface alone may approach and meet an existing road without cutting it.
 if(i<0||farm.contains(i)||world.waterAt(i)||(!isSandbox&&(world.publicRoads.mask[i]||world.publicRoads.buildings[i]||world.protectedCells.has(i)||world.grid[i]||world.land[i]!=null))||worksBlocked(i,x,z)||sandboxTrees?.blocks(x,z,.55,env.treePresent)||(riverTrial?.depth(x,z)??0)>.05)return false;
 const h=earth.height(x,z);
 return [[-.5,-.5],[-.5,.5],[.5,-.5],[.5,.5]].every(([a,b])=>Math.abs(earth.height(x+a,z+b)-h)<.32);
}
function worksBlocked(i,x,z){
 if(marketView?.yard(x,z,.5))return 'Área do Mercado Agrícola.';
 if(verts?.yard(x,z,.49))return 'Área da concessionária Verts.';
 if(shed?.yard(x,z,.49))return 'Área da oficina agrícola.';
 if(isSandbox){
  if(i<0||env?.agricultureBlocked(i,x,z)||world.agroSolids.has(i)||sandboxTrees?.blocks(x,z,.5,env?.treePresent,false))return 'Remova o obstáculo físico antes de trabalhar.';
  // Don't cut directly under parked machinery. No exclusion radius around
  // empty yards, resource labels, or old roads.
  if(fleetTargets(aux?.id??(tractorDrive?'tractor':null)).some(t=>t.contains(x,z)&&!(tractorDrive&&t.id==='loader'&&earth.mounted)))return 'Retire o veículo do ponto de trabalho.';
  return null;
 }
 if(farm?.contains(i))return 'A área encosta numa plantação.';
 if((isWaterMap?baseAgroBlock(i):world.agroBlockAt(i))||env.agricultureBlocked(i,x,z)||onAirstrip(airstrip,x,z)||circuitAt(raptorCircuit,x,z).track||
  raptorTrail?.rocks.some(r=>Math.hypot(x-r.x,z-r.z)<r.r+.7))return 'A área encosta em pista, rocha ou construção.';
 const stand=earth?.stand;
 if(stand&&Math.abs(x-stand.x)<=2&&z>=stand.z-3&&z<=stand.z+4)return 'Deixe livre o pátio da pá.';
 if([compactYard,largeYard,raptorYard].some(y=>y&&Math.abs(x-y.x)<4&&Math.abs(z-y.z)<4)||
    trialStops?.some(q=>Math.hypot(x-q.x,z-q.z)<3))return 'Deixe livre o pátio ou o ponto de entrega.';
 if([compactHaul?.pose,compactHaul?.trailer,haul?.pose,raptorDrive?.state,planeState?.ground?planeState:null,combinePark,lastManualCombine,...spareBodies().map(([,p])=>p)].some(q=>q&&Math.hypot(x-q.x,z-q.z)<2))return 'Retire os veículos de perto da área.';
 return null;
}
function riverTrialBlocked(i,x,z,placed=true){
 if(verts?.yard(x,z,.49)||marketView?.yard(x,z,.5))return true;
 if(isSandbox)return i<0||!!(env?.agricultureBlocked(i,x,z)||world.agroSolids.has(i));
 return i<0||!!(world.publicRoads.mask[i]||world.publicRoads.buildings[i]||world.protectedCells.has(i)||
  world.grid[i]||world.land[i]!=null||baseAgroBlock(i)||env.agricultureBlocked(i,x,z)||
  circuitAt(raptorCircuit,x,z).track||onAirstrip(airstrip,x,z)||raptorTrail?.rocks.some(p=>Math.hypot(x-p.x,z-p.z)<p.r+.7)||
  placed&&((!isWaterMap&&farm?.contains(i))||[compactYard,largeYard,raptorYard,earth?.stand].some(p=>p&&Math.hypot(x-p.x,z-p.z)<3.3)));
}
function installRiverTrial(saved){
 if(isWaterMap){
  riverTrial=isSandbox?createSandboxHydrology(world,earth.height,(i,x,z)=>!earth.hasGround(x,z)||riverTrialBlocked(i,x,z)):createRiverTrial(world,null,earth.height,riverTrialBlocked,{mapWide:true});
  if(isSandbox){riverTrial.tick(0,true);world.waterAt=i=>riverTrial.active().has(i)?(world.water[i]||1):0;}
  riverTrialVisual=createRiverMapVisual(scene,world,earth.height);
  irrigation=createMapIrrigation(world,riverTrial,earth.height,saved);
  return;
 }
 const site=chooseRiverTrial(world,map.spawn,(i,x,z)=>riverTrialBlocked(i,x,z,false),
  p=>excavatorFits(p,(x,z)=>{
   const a=Math.round(x),b=Math.round(z),i=world.idx(a,b);
   return !world.waterAt(i)&&!riverTrialBlocked(i,a,b,false);
  }));
 if(!site)return;
 riverTrial=createRiverTrial(world,site,earth.height,riverTrialBlocked);
 riverTrialVisual=createRiverTrialVisual(scene,world,earth.height);
}
function prepRiverTest(enterBat=false){
 const q=riverTrial?.site;if(!q)return;
 if(enterBat){
  const v=campAux.excavator;
  if(!v||!excavatorClear(q.pose)||earth.excavator.length){
   showEarthMenu();lines('A vaga da margem precisa estar livre e a concha vazia. Você também pode dirigir até lá.');return;
  }
  v.pose={...q.pose};v.arm=excavatorArm(PARK);v.controller=null;drawAux(v,0,0);startAux('excavator');return;
 }
 closePanel();setMark(false);viewAt(q.x,q.z,13);announce('Teste do rio · escave a margem seca até a água entrar no canal.');
}
function refreshRiver(dt,force=false){
 if(!riverTrial)return;
 if(riverTrial.tick(dt,force)){
  riverTrialVisual.update(riverTrial.active(),riverTrial.seams());
  if(irrigation)visual?.waterChanged();
 }
 riverTrialVisual.tick(last*.001);
}
function clearAlteredMud(){
 if(!isSandbox||!sandboxSurfaces)return;
 for(let i=mudPatches.length-1;i>=0;i--){
  const p=mudPatches[i];let altered=false;
  for(let z=Math.floor(p.z-3);z<=Math.ceil(p.z+3)&&!altered;z++)for(let x=Math.floor(p.x-3);x<=Math.ceil(p.x+3);x++)
   if(sandboxSurfaces.removedAt(world.idx(x,z))&&roadMudAt([p],x,z)){altered=true;break;}
  if(altered){const m=sandboxMudVisuals.get(p.id);m?.removeFromParent();m?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});sandboxMudVisuals.delete(p.id);mudPatches.splice(i,1);}
 }
}
function refreshEarth(dt=0,force=false){
 roadPaintTimer-=dt;
 if(sandboxRoads&&(force||roadPaintTimer<=0)){
  const roadsChanged=sandboxSurfaces.dirtyRects();if(roadsChanged.length){clearAlteredMud();env.refreshRoadMask();}
  for(const r of [...sandboxRoads.dirtyRects(),...roadsChanged]){env.paintSandboxRoads(r);env.refreshAgriculture(r);}
  roadPaintTimer=.14;
 }
 meshTimer-=dt;sceneryTimer-=dt;
 if(meshTimer<=0||force){
  const rects=earth.dirtyRegions();
  if(isSandbox&&rects.length)visual?.terrainChanged(rects);
  if(rects.length){
   for(const r of rects){
    env.updateEarthworks(r,earth.height);demolition?.terrainChanged(r);
    if((isWaterMap&&riverTrial)||overlapsRiverTrial(riverTrial?.site,r)){if(!isSandbox)env.updateRiverBanks(r,earth.height);riverTrial.mark(r);riverTrialVisual.mark?.(r);}
    if(!sceneryPatch)sceneryPatch=new Map();const k=Math.floor(r.x/32)+':'+Math.floor(r.z/32),q=sceneryPatch.get(k);if(q){const x=Math.min(q.x,r.x),z=Math.min(q.z,r.z);sceneryPatch.set(k,{x,z,width:Math.max(q.x+q.width,r.x+r.width)-x,depth:Math.max(q.z+q.depth,r.z+r.depth)-z});}else sceneryPatch.set(k,r);
   }
   if(isSandbox&&planeState?.ground){planeState.y=planeFloor(planeState.x,planeState.z);planeMesh.render(planeState,0,false,planeState.y);}
   meshTimer=isSandbox ? .016 : .067;
  }
 }
 if(isSandbox&&airstrip&&!runwayRemoved&&farm&&(force||compactDirty)&&runwayHasCrops()){runwayRemoved=true;planeMesh.runway.visible=false;}
 if(sceneryPatch&&(force||sceneryTimer<=0)){
  for(const r of sceneryPatch.values())env.refreshAgriculture({x:r.x-1,z:r.z-1,width:r.width+2,depth:r.depth+2});
  sceneryPatch=null;sceneryTimer=.5;
 }
 refreshRiver(dt,force);
}
function showEarthMenu(){
 showPanel('Terraplanagem livre');
 lines('Não precisa demarcar. Engate a pá no trator grande e trabalhe onde houver solo livre no mapa.',
 'Analógico da pá: ↑ sobe a lança, ↓ baixa, ← recolhe a concha e → despeja. Na terra, encoste o gume no chão e avance devagar. Recolha a concha para interromper a descarga.',
 isSandbox?'Escave margens e leitos, aterre trechos e abra novos canais. A água segue as conexões com as nascentes. Estradas antigas e solo das jazidas também podem ser alterados; escavar ou aterrar uma lavoura destrói o cultivo naquele ponto. Remova árvores e estruturas físicas antes de trabalhar.':isWaterMap?'Margens podem ser escavadas em todo o mapa. Leitos originais, estradas, jazidas, plantações e construções ficam protegidos.':
 'Estradas, rios, jazidas, plantações e construções ficam protegidos. A terra que cai sobre um piso protegido fica solta e pode ser recolhida.');
 if(isWaterMap){
  if(isSandbox)lines('Demolição: conduza o trator de esteiras contra estruturas e ruínas. Continue pressionando; o entulho permanece e pode ser empurrado.');
  if(isSandbox)lines('Floresta física: avance com o trator grande contra árvores finas, ou empurre com a concha da SET7. Com a pá ou concha abaixada, empurre os troncos para fora do terreno. Eles ficam onde você deixar, inclusive ao reabrir.');
  lines('Abra um canal abaixo da água e ligado ao rio para encher. Para regar, leve o canal até duas células do campo, sem um barranco alto no meio.',
   'Um solo úmido por parte da safra rende até 25% a mais. Ficar alagado por parte da safra pode cortar até metade da colheita. Aterre a entrada do canal para interromper a água. Esta partida tem save próprio.');
 }else if(riverTrial){
  lines('Teste do rio: escave a margem seca até abrir uma passagem abaixo da linha d’água. O canal só enche se estiver ligado ao rio. Aterre a entrada para interromper o fluxo.');
  panelBody.append(button('Mostrar trecho do rio',()=>prepRiverTest()),button('Testar na margem com a SET7',()=>prepRiverTest(true)));
 }
 if(earth.stand)panelBody.append(button('Mostrar o pátio da pá',()=>{
  const q=earth.stand;closePanel();setMark(false);viewAt(q.x,q.z,9);announce('Pátio da pá · siga a seta de frente e pare na vaga amarela.');
 }));else lines('Sem vaga livre para a pá nesta partida.');
 panelBody.append(button('Entrar no trator grande',startTractor));
 if(campAux.excavator){lines('Escavadeira: pare e toque em Operar braço. Posicione a concha, recolha terra e gire a cabine para outro ponto. Vire a concha para despejar.');panelBody.append(button('Entrar na escavadeira',()=>startAux('excavator')));}
 if(isSandbox&&campAux.bucketwheel){lines('GOLIATH: ligue a roda, baixe a lança e a terra seguirá pelas esteiras até a traseira.');panelBody.append(button('Entrar no GOLIATH R-01',()=>startAux('bucketwheel')));}
 if(campAux.grader){lines('Motoniveladora: baixe a lâmina e avance devagar. Lâmina reta preenche pontos baixos; inclinada, também empurra o excedente para o lado.',...(isSandbox?['Para fazer uma estrada, libere o caminho de árvores e troncos, deixe a lâmina reta e abaixada, depois dirija pelo trajeto desejado. Repita para compactar. O caminho segue o relevo e pode voltar a ser lavoura.']:[]));panelBody.append(button('Entrar na motoniveladora',()=>startAux('grader')));}
}
function noteFreeWork(r){
 for(const q of r?.created??[]){
  sandboxRoads?.clearRect({...q,width:1,depth:1});sandboxSurfaces?.clearRect({...q,width:1,depth:1});
  const p=sandboxFieldPatch;
  if(!p)sandboxFieldPatch={x:q.x,z:q.z,width:1,depth:1};
  else{
   const x=Math.min(p.x,q.x),z=Math.min(p.z,q.z),right=Math.max(p.x+p.width,q.x+1),bottom=Math.max(p.z+p.depth,q.z+1);
   sandboxFieldPatch={x,z,width:right-x,depth:bottom-z};
  }
 }
 if(r?.changed){compactDirty=true;if(!starterId)starterId=farm.list()[0]?.id??0;}
}
function refresh(p=null){
 if(sandboxFieldPatch){env.refreshAgriculture(sandboxFieldPatch);sandboxFieldPatch=null;}
 if(p&&farm.get(p.id)&&sandboxRoads){
  if(p.free||p.expanded){for(let j=0;j<p.cover.length;j++)if(p.cover[j]!=='.'){const cell={x:p.x+j%p.width,z:p.z+Math.floor(j/p.width),width:1,depth:1};sandboxRoads.clearRect(cell);sandboxSurfaces?.clearRect(cell);}}
  else {sandboxRoads.clearRect(p);sandboxSurfaces?.clearRect(p);}
 }
 visual.sync(farm.list(),world.getClock());if(p)env.refreshAgriculture(p);
}
function showPanel(title){
 if(noticeUntil!==Infinity)hideNotice();
 if(aux?.id==='bucketwheel'){wheelLeft.reset();wheelRight.reset();aux.controller?.stop();keys.clear();loaderKeys.clear();}
 if(aux?.id==='excavator'||aux?.id==='backhoe'){resetExcInputs();loaderTouch.reset();drivingTouch.reset();aux.controller?.stop?.();keys.clear();loaderKeys.clear();}
 setQuickMenu(false);
 closeBoard();closeService();
 if(walk){walkingTouch.reset();keys.clear();lookDrag=null;el('boardVehicle').hidden=el('readNote').hidden=true;}
 delete panel.dataset.graphics;delete panel.dataset.raptorSheet;delete panel.dataset.vehicles;delete panel.dataset.flourOrder;delete panel.dataset.shopOrders;delete panel.dataset.field;delete panel.dataset.phase;delete panel.dataset.helpers;delete panel.dataset.itinerary;delete panel.dataset.routeScreen;delete panel.dataset.trial;delete panel.dataset.map;delete panel.dataset.bills;panelBody.classList.remove('route-page');
 uiText(el('panelTitle'),title);panelBody.replaceChildren();if(!panel.open)panel.showModal();
}
function lines(...strings){
 for(const text of strings){const p=document.createElement('p');p.textContent=text;panelBody.append(p);}
}
function closePanel(){inspectId=null;panel.close();}
function soilDot(color){
 const dot=document.createElement('span');dot.className='field-dot';dot.setAttribute('aria-hidden','true');dot.style.setProperty('--field-color',color);return dot;
}
function fieldLegend(id){
 showPanel('Estados do campo');
 const list=document.createElement('ol');list.className='field-guide';
 for(const info of [SOIL_PHASES.raw,SOIL_PHASES.prepared,...WHEAT_PHASES]){
  const row=document.createElement('li'),title=document.createElement('strong'),detail=document.createElement('small');
  title.textContent=info.label;detail.textContent=info.detail;row.append(soilDot(info.color),title,detail);list.append(row);
 }
 panelBody.append(list,button('Voltar ao campo',()=>inspect(id)));
}
function irrigationStatus(p){
 const s=irrigation.summary(p);
 return 'Água no campo: '+s.wet+' de '+p.area+' células úmidas'+(s.flood?' · '+s.flood+' alagadas':'')+'.';
}
function beginFieldMark(){
 if(mode==='walk')leave();
 if(mode!=='map')return;
 closePanel();routeMark=null;setMark(true);
}
function selectCareerField(id){
 const p=farm.get(id),old=farm.get(starterId);
 if(!p||old?.id!==id&&old?.tank)return false;
 if(starterId===id)return true;
 starterId=id;handActive=false;handCell=-1;
 if(parkedManual&&lastManualCombine){
  const oldDock=parkedManual.dock;
  const dock=chooseCampaignDock(p);lastManualCombine={...lastManualCombine,id};
  parkedManual.dock=dock;parkedManual.visual.setDock(dock);
  if(oldDock?.external)env.refreshAgriculture(oldDock);if(dock.external)env.refreshAgriculture(dock);
 }
 save();return true;
}
function showSandboxFields(){
 showPanel('Meus campos');
 if(!farm.list().length)lines('Nenhum campo ainda. Use enxada ou arado em terreno livre, ou demarque uma área.');
 for(const p of farm.list())panelBody.append(button('Campo '+p.id+' · '+cropName(p)+' · '+FIELD_LOOKUP[farm.stage(p)].label,()=>inspect(p.id)));
 panelBody.append(button('Demarcar campo',beginFieldMark));
}
const fieldSize=p=>p.area===p.width*p.depth?p.width+' × '+p.depth:p.area+' células';
function campaignFields(){
 showPanel('Meus campos');
 if(!farm.list().length)lines('Nenhum campo demarcado. Escolha dois cantos de um terreno livre para começar.');
 for(const p of farm.list())panelBody.append(button((p.id===starterId?'Cultivando · ':'')+'Campo '+p.id+' · '+fieldSize(p),()=>campaignField(p.id)));
 panelBody.append(button('Demarcar campo',beginFieldMark),button('Comprar terras',openLands),button('Voltar ao objetivo',()=>campaignGuide()));
}
function campaignField(id,note=''){
 const p=farm.get(id);if(!p){campaignFields();return;}
 showPanel('Campo '+p.id+' · '+fieldSize(p));
 const c=farm.coverage(p);lines(note||((p.id===starterId?'Campo selecionado. ':'')+cropName(p)+' · '+FIELD_LOOKUP[farm.stage(p)].label),'Arado: '+c.tilled+'/'+p.area+' · Semeado: '+c.seeded+'/'+p.area,...(p.plantedAt===null?[]:['Regado: '+(p.watered?p.watered.replaceAll('0','').length:0)+'/'+(p.seasonArea??p.area)+' · planta regada rende até 25% a mais']),'Na doca: '+(stockText(p.stockCrops)||'vazia')+' · Tanque: '+p.tank);
 const row=document.createElement('div');row.className='rows';
 row.append(button('Cultivar este campo',()=>{if(selectCareerField(id)){campaignGuide();}else campaignField(id,'Descarregue o tanque da colheitadeira do campo atual antes de trocar.');}));
 if(p.id===starterId&&campaign.state().tractor)row.append(button('Escolher cultura',()=>campaignCropMenu()));
 row.append(button('Ver campo no mapa',()=>{if(walk)leave();closePanel();viewAt(p.x+(p.width-1)/2,p.z+(p.depth-1)/2,11);}));
 row.append(button('Desmarcar campo',()=>confirmRemoveField(id)),button('Meus campos',campaignFields),button('Demarcar novo campo',beginFieldMark));panelBody.append(row);
}
function confirmRemoveField(id){
 const p=farm.get(id);if(!p)return;
 showPanel('Desmarcar este campo?');
 if(p.stock||p.tank){
  lines('Há grãos na doca ou no tanque. Recolha e descarregue antes de desmarcar para não perder a colheita.');
  panelBody.append(button('Voltar',()=>inspect(id)));return;
 }
 lines(p.cover.includes('2')?'A cultura ainda plantada será perdida. Os grãos já guardados e o dinheiro não mudam.':'A demarcação e os sulcos serão retirados. O solo e os grãos já guardados ficam preservados.');
 panelBody.append(button('Desmarcar',()=>{
  const current=farm.get(id);if(!current||current.stock||current.tank){confirmRemoveField(id);return;}
  if(drive?.id===id){lines('Saia da máquina antes de desmarcar.');return;}
  if(helpers.activeId===id||helpers.itineraryRunning&&helpers.itinerary()?.stops?.some(s=>s.id===id))pauseHelpers();
  const removed=farm.remove(id);if(!removed)return;
  if(!isCampaign)releaseMillForField(id);
  helpers.remove(id);handActive=false;handCell=-1;
  if(starterId===id){
   if(isCampaign){
    starterId=0;const next=farm.list()[0];
    if(next)selectCareerField(next.id);
    else if(parkedManual&&lastManualCombine){const oldDock=parkedManual.dock;lastManualCombine={...lastManualCombine,id:0};parkedManual.dock=null;parkedManual.visual.setDock(null);if(oldDock?.external)env.refreshAgriculture(oldDock);}
   }else starterId=farm.list()[0]?.id??0;
  }
  if(!isCampaign&&lastManualCombine?.id===id&&parkedManual){const oldDock=parkedManual.dock;lastManualCombine={...lastManualCombine,id:0};parkedManual.dock=null;parkedManual.visual.setDock(null);if(oldDock?.external)env.refreshAgriculture(oldDock);}
  if(combinePark?.id===id)combinePark=null;
  closePanel();refresh(removed);save();
  if(isCampaign)campaignFields();else announce('Campo desmarcado. Você pode cultivar outro local.');
 }),button('Cancelar',()=>inspect(id)));
}
function inspect(id){
 if(isCampaign){campaignField(id);return;}
 const p=farm.get(id);if(!p)return;
 inspectId=id;
 const phase=farm.stage(p),c=farm.coverage(p),seconds=farm.secondsLeft(p),info=FIELD_LOOKUP[phase];
 showPanel(p.free?'Campo livre '+p.id+' · '+p.area+' células':'Campo '+p.id+' · '+fieldSize(p));
 panel.dataset.field=String(id);panel.dataset.phase=phase;
 const badge=document.createElement('div'),label=document.createElement('strong'),time=document.createElement('span');
 badge.className='field-state';label.textContent=info.label;time.className='field-time';time.textContent=seconds?growTime(seconds)+' até colher':'';
 badge.append(soilDot(info.color),label,time);panelBody.append(badge);
 if(phase==='raw'&&c.tilled)lines('Arado: '+c.tilled+'/'+p.area+' células');
 if(phase==='planting')lines('Semeado: '+c.seeded+'/'+p.area+' células');
 if(irrigation){const wet=document.createElement('p');wet.className='field-irrigation';wet.textContent=irrigationStatus(p);panelBody.append(wet);}
 if(p.fertilized)lines('Adubo aplicado: '+p.fertilized+' de '+(p.seasonArea??p.area)+' células.'+(p.fertilized>=Math.ceil((p.seasonArea??p.area)*.5)?' A plantação cresce mais rápido.':''));
 lines(cropName(p)+' · Tanque: '+p.tank+'/'+harvestTankCapacity(p),'Na doca: '+(stockText(p.stockCrops)||'vazia'),'Ensacado: '+(stockText(farm.baggedCrops())||'nenhum'));
 const rows=document.createElement('div');rows.className='rows';panelBody.append(rows);
 rows.append(button('Entrar no trator pequeno',()=>startCompact(p.id)));
 if(phase==='raw'&&!p.tank)rows.append(button('Trator · Arar',()=>startTractor('plow')));
 if(phase==='prepared'||phase==='planting')rows.append(button('Trator · Semear',()=>startTractor('seed')));
 rows.append(button(phase==='ripe'||p.tank?'Colheitadeira':'Colheitadeira · Treinar direção',()=>startDrive(id,'harvest')));
 if(isSandbox&&p.free){
  const choose=button('Escolher cultura · '+cropName(p),()=>{
   showPanel('O que plantar?');lines('Escolha a cultura antes de semear.');
   const list=document.createElement('div');list.className='rows';
   for(const [key,name] of Object.entries(CROPS)){
    const b=button(name,()=>{if(farm.setCrop(id,key)){refresh();save();inspect(id);}});
    b.disabled=p.plantedAt!==null||p.cover.includes('2')||p.tank>0||p.crop===key;list.append(b);
   }
   list.append(button('Voltar ao campo',()=>inspect(id)));panelBody.append(list);
  });rows.prepend(choose);
  lines('Campo livre: trabalhe a pé ou com as máquinas. Ajudantes ainda exigem campo retangular.');
 }else{
  const crew=button('Ajudantes · Cultivar automaticamente',()=>configureHelpers(id));
  crew.className='helper-primary helper-entry';rows.before(crew);
  if(helpers.get(id)){const state=document.createElement('p');state.className='helper-state';crew.after(state);syncHelperStatus(id);}
 }
 rows.append(button('Legenda dos estágios',()=>fieldLegend(id)));
 const trial=millTrial?.state();
 if(trial?.kit)rows.prepend(button('Instalar moenda neste campo',()=>installMill(id)));
 if(trial?.mill?.id===id)rows.prepend(button('Usar a moenda',()=>showTrial('mill')));
 if(p.stock)rows.append(button('Ensacar grãos',()=>{farm.collect(id);refresh();save();inspect(id);}));
 rows.append(button('Desmarcar campo',()=>confirmRemoveField(id)));
}
const helperSteps=[
 ['Arar','O trator prepara a terra.'],['Semear','O trator planta o trigo.'],['Esperar','O trigo cresce sozinho.'],
 ['Colher','A colheitadeira recolhe o trigo maduro.'],['Descarregar','A colheitadeira leva o trigo para a doca.']
];
const helperStepFor={plow:0,seed:1,parkTractor:2,grow:2,harvest:3,deliver:4,unloading:4,parkCombine:4,full:4};
function syncHelperStatus(id){
 const plan=helpers.get(id),p=farm.get(id);
 if(!p)return;
 const kind=plan?.enabled?helpers.status(id):'paused';
 const status=panelBody.querySelector('.helper-state');
 if(status&&plan){
  const text=HELPER_LABELS[kind];
  uiText(status,text+' · Safras concluídas: '+plan.cycles);
 }
 const progress=panelBody.querySelector('.helper-progress');
 if(!progress)return;
 const index=plan?.enabled?helperStepFor[kind]:undefined;
 for(const [i,row] of [...panelBody.querySelectorAll('.helper-steps li')].entries()){
  if(i===index)row.setAttribute('aria-current','step');else row.removeAttribute('aria-current');
 }
 const total=p.area;
 let current=plan?.enabled?'As máquinas seguem para o próximo passo.':'';
 if(kind==='plow'&&plan?.enabled)current=total-farm.coverage(p).raw+' de '+total+' células aradas.';
 if(kind==='seed'&&plan?.enabled)current=farm.coverage(p).seeded+' de '+total+' células semeadas.';
 if(kind==='grow')current='Faltam '+growTime(farm.secondsLeft(p))+' de jogo. A colheita começa sozinha.';
 if(kind==='harvest')current=farm.coverage(p).seeded+' células ainda por colher.';
 if(kind==='deliver'||kind==='unloading')current='Tanque: '+p.tank+' de '+harvestTankCapacity(p)+' unidades.';
 if(kind==='blocked')current='Pause os ajudantes para reposicionar a máquina e depois retome.';
 if(kind==='full')current='Ensaque o trigo para liberar espaço de contagem.';
 uiText(progress,current);progress.hidden=!current;
 const stock=panelBody.querySelector('.helper-stock');
 if(stock)uiText(stock,'Na doca: '+(stockText(p.stockCrops)||'vazia')+' · Sem limite neste teste');
 const bag=panelBody.querySelector('.helper-bag');
 if(bag){bag.disabled=p.stock===0;bag.hidden=p.stock===0;}
}
function configureHelpers(id){
 const p=farm.get(id);if(!p)return;
 if(p.free){showPanel('Ajudantes');lines('Campos livres são manuais nesta etapa. Os ajudantes continuam disponíveis nos campos retangulares.');panelBody.append(button('Voltar ao campo',()=>inspect(id)));return;}
 const routeActive=helpers.itinerary()?.enabled;
 const plan=helpers.get(id),busy=helpers.activeId!==null&&helpers.activeId!==id;
 showPanel('Ajudantes · Campo '+id);panel.dataset.helpers=String(id);
 // This dialog stays open as stages change. Updating text in place preserves
 // keyboard focus and lets a beginner watch state without reopening the panel.
 const intro=document.createElement('p');intro.className='helper-intro';
 intro.textContent=plan?.enabled?'A safra recomeça sozinha depois da última descarga.':'O trator e a colheitadeira cuidam da safra. Você pode acompanhar ou pausar quando quiser.';
 panelBody.append(intro);
 const status=document.createElement('p');
 status.className='helper-state';status.setAttribute('role','status');
 status.hidden=!plan;panelBody.append(status);
 const progress=document.createElement('p');progress.className='helper-progress';panelBody.append(progress);
 const action=document.createElement('div');action.className='helper-actions';panelBody.append(action);
 const equip=document.createElement('details');equip.className='helper-options';
 const summary=document.createElement('summary');
 summary.textContent='Cultivo e máquinas · '+CROPS[plan?.crop??'wheat'];
 equip.append(summary);
 const form=document.createElement('div');form.className='helper-form';equip.append(form);
 function select(key,label,options,value){
  const line=document.createElement('div'),name=document.createElement('label'),control=document.createElement('select');
  control.id='helper-choice-'+key;name.htmlFor=control.id;name.textContent=label;
  line.append(name,control);form.append(line);
  for(const [key,name] of options){const item=document.createElement('option');item.value=key;item.textContent=name;control.append(item);}
  control.value=value;control.disabled=!!plan?.enabled;return control;
 }
 const crop=select('crop','Cultivo',Object.entries(CROPS),plan?.crop??'wheat');
 const tr=select('tractor','Arar e semear',[['tractor',MACHINES.tractor]],plan?.tractor??'tractor');
 const co=select('combine','Colher e descarregar',[['combine',MACHINES.combine]],plan?.combine??'combine');
 const watch=button('Acompanhar no mapa',()=>{
  if(mode!=='map')leave();
  setMark(false);closePanel();
  const span=Math.max(11,Math.max(p.width,p.depth)/Math.min(1,camera.aspect))*1.25;
  viewAt(p.x+(p.width-1)/2,p.z+(p.depth-1)/2,span);
 });
 watch.className='helper-primary';
 if(plan?.enabled){
  action.append(watch,button('Pausar ajudantes',()=>{helpers.enable(id,false);clearHelperCombine();save();configureHelpers(id);}));
 }else if(routeActive){
  const occupied=document.createElement('p');occupied.textContent='As máquinas estão seguindo o roteiro de campos.';
  action.append(occupied,button('Ver o trabalho',()=>configureItinerary(id)));
 }else if(busy){
  const occupied=document.createElement('p');occupied.textContent='As máquinas estão no campo '+helpers.activeId+'. Pause aquele campo para usá-las aqui.';
  action.append(occupied,button('Ver campo em trabalho',()=>configureHelpers(helpers.activeId)));
 }else{
  const launch=button(plan?'Retomar safra':'Começar safra automática',()=>{
   if(helpers.itinerary()?.enabled||helpers.activeId!==null&&helpers.activeId!==id)return;
   if(looseGrain){lines('Engate uma plataforma antes de iniciar a safra.');return;}
   if(!helpers.configure(id,{crop:crop.value,tractor:tr.value,combine:co.value}))return;
   if(helpers.enable(id,true)){save();configureHelpers(id);}
  });
  launch.className='helper-primary';action.append(launch);
 }
 const steps=document.createElement('ol');steps.className='helper-steps';steps.setAttribute('aria-label','Etapas da safra');
 for(const [label,help] of helperSteps){
  const li=document.createElement('li'),name=document.createElement('strong'),desc=document.createElement('small');
  name.textContent=label;desc.textContent=help.replace('o trigo','a cultura').replace('O trigo','A cultura');li.append(name,desc);steps.append(li);
 }
 const stock=document.createElement('small');stock.className='helper-stock';
 const bag=button('Ensacar grãos da doca',()=>{const result=farm.collect(id);if(result.ok){refresh();save();syncHelperStatus(id);}});
 bag.className='helper-bag';
 action.append(button('Trabalhar em vários campos',()=>configureItinerary(id)));
 panelBody.append(steps,stock,bag,equip,button('Voltar ao campo',()=>inspect(id)));
 syncHelperStatus(id);
}

const simpleWork={plow:'Preparando a terra',seed:'Plantando',grow:'Esperando a planta crescer',
 harvest:'Colhendo',deliver:'Levando os grãos para a doca',unloading:'Deixando os grãos na doca',
 transit:'Indo para o próximo campo',waiting:'Esperando a vez',parkTractor:'Saindo da frente',parkCombine:'Saindo da frente',
 paused:'Pausou',done:'Terminou',blocked:'Não conseguiu passar',full:'Precisa esvaziar a doca'};
const seedIcons={wheat:'🌾',canola:'🌼',corn:'🌽'};
const flatButton=(title,fn,main=false)=>{
 const b=button(title,fn);b.className=main?'helper-primary route-btn':'route-btn';return b;
};
function routeSection(title){
 showPanel(title);
 panel.dataset.routeScreen='yes';
 panelBody.classList.add('route-page');
 panel.scrollTop=0;
}
function routeNote(text){
 const p=document.createElement('p');p.className='route-note';p.textContent=text;panelBody.append(p);
}
function routeButtons(...items){
 const div=document.createElement('div');div.className='route-actions';div.append(...items);panelBody.append(div);return div;
}
function routeMore(label){
 const d=document.createElement('details'),s=document.createElement('summary');s.textContent=label;d.append(s);panelBody.append(d);return d;
}
function rememberRoute(origin){
 const plan=helpers.itinerary();
 if(!routeDraft)routeDraft={origin,stops:plan?.stops.map(s=>({...s}))??[],repeat:plan?.repeat??false};
 routeDraft.stops=routeDraft.stops.filter(s=>farm.get(s.id));
 return routeDraft;
}
function viewWorkField(id){
 const p=farm.get(id);if(!p)return;
 if(mode!=='map')leave();
 closePanel();viewAt(p.x+(p.width-1)/2,p.z+(p.depth-1)/2,Math.max(13,Math.max(p.width,p.depth)*1.4));
}
function configureItinerary(origin){
 if(helpers.itineraryRunning){routeLive(origin);return;}
 const d=rememberRoute(origin);
 if(d.stops.length)routeReview(d);
 else routeChooseField(d,0);
}
function routeLive(origin){
 routeSection('As máquinas estão trabalhando');
 panel.dataset.itinerary=String(origin);
 const live=document.createElement('div');live.className='route-workers';
 for(const [kind,label,icon] of [['tractor','Trator','🚜'],['combine','Colheitadeira','🌾']]){
  const row=document.createElement('div'),title=document.createElement('strong'),detail=document.createElement('p');
  title.textContent=icon+' '+label;detail.dataset.worker=kind;row.append(title,detail);live.append(row);
 }
 panelBody.append(live);
 routeButtons(flatButton('Ver no mapa',()=>{
  const t=helpers.itineraryStatus('tractor'),c=helpers.itineraryStatus('combine');
  viewWorkField(t?.id??c?.id??origin);
 },true),flatButton('Pausar',()=>{helpers.enableSequence(false);save();routeDraft=null;routeReview(rememberRoute(origin),'Trabalho pausado. Você pode continuar de onde parou.');}));
 syncItinerary();
}
function routeChooseField(d,index){
 const editing=index<d.stops.length;
 const open=farm.list().filter(p=>!p.free&&!d.stops.some((s,i)=>i!==index&&s.id===p.id));
 routeSection(index===0&&!editing?'Qual campo vai primeiro?':'Qual campo vem depois?');
 routeNote('Toque no campo onde as máquinas vão trabalhar.');
 const choices=document.createElement('div');choices.className='route-choices';
 for(const p of open){
  const pick=flatButton('Campo '+p.id,()=>routeChooseCrop(d,index,p.id));
  const size=document.createElement('small');size.textContent=fieldSize(p);size.setAttribute('aria-hidden','true');pick.append(size);
  choices.append(pick);
 }
 panelBody.append(choices);
 if(!open.length){
  routeNote('Você já colocou todos os campos na fila. Crie outro para continuar.');
  routeButtons(flatButton('Criar outro campo',()=>routeCreateField(d,index),true));
 }
 routeButtons(flatButton('Voltar',()=>d.stops.length?routeReview(d):configureHelpers(d.origin)));
}
function routeCreateField(d,index){
 if(mode!=='map')leave();
 closePanel();setMark(true);routeMark={d,index};
 uiText(hint,'Toque em um canto do novo campo e depois no canto do outro lado.');
}
function routeChooseCrop(d,index,id){
 const p=farm.get(id);if(!p){routeChooseField(d,index);return;}
 const prior=d.stops[index],same=prior?.id===id,existing=p.plantedAt!==null||p.tank>0||p.cover.includes('2');
 routeSection('O que plantar no campo '+id+'?');
 routeNote(existing?'Já tem '+cropName(p).toLowerCase()+' aqui. Colha essa planta antes de trocar.':'Toque na semente que você quer plantar.');
 const choices=document.createElement('div');choices.className='route-choices';
 const pick=(crop,mode=null)=>{
  d.stops[index]={id,crop,sow:mode!=='plow',hold:mode==='hold'?true:mode==='plow'?false:same&&prior.hold};
  routeReview(d);
 };
 for(const [crop,name] of Object.entries(CROPS)){
  const b=flatButton(name,()=>pick(crop));
  const icon=document.createElement('span');icon.textContent=seedIcons[crop];icon.setAttribute('aria-hidden','true');b.prepend(icon);
  b.disabled=existing&&p.crop!==crop;
  if(same&&prior?.sow&&prior.crop===crop)b.classList.add('route-selected');
  choices.append(b);
 }
 panelBody.append(choices);
 const extra=routeMore('Outras tarefas');
 const extras=document.createElement('div');extras.className='route-actions';
 extras.append(flatButton('Só preparar a terra',()=>pick(p.crop,'plow')));
 if(same&&prior.sow)extras.append(flatButton(prior.hold?'Ir ao próximo depois de plantar':'Esperar a colheita antes de ir',()=>{
  d.stops[index]={...prior,hold:!prior.hold};routeReview(d);
 }));
 extra.append(extras);
 if(same){
  const edit=routeMore('Mudar a ordem ou tirar da fila'),actions=document.createElement('div');actions.className='route-actions';
  const move=(offset)=>{[d.stops[index],d.stops[index+offset]]=[d.stops[index+offset],d.stops[index]];routeReview(d);};
  if(index>0)actions.append(flatButton('Colocar antes',()=>move(-1)));
  if(index<d.stops.length-1)actions.append(flatButton('Colocar depois',()=>move(1)));
  actions.append(flatButton('Tirar este campo da fila',()=>{
   d.stops.splice(index,1);if(d.stops.length)routeReview(d);else routeChooseField(d,0);
  }));
  edit.append(actions);
 }
 routeButtons(flatButton('Voltar',()=>d.stops.length?routeReview(d):routeChooseField(d,index)));
}
function routeReview(d,message=''){
 if(!d.stops.length){routeChooseField(d,0);return;}
 const old=helpers.itinerary(),enough=d.stops.length>=2;
 const available=farm.list().some(p=>!p.free&&!d.stops.some(s=>s.id===p.id));
 const same=old&&old.repeat===d.repeat&&JSON.stringify(old.stops)===JSON.stringify(d.stops);
 const resuming=same&&(old.repeat||old.tractor<old.stops.length||old.combine<old.stops.length);
 routeSection('Por onde as máquinas vão?');
 if(message){const notice=document.createElement('p');notice.className='route-notice';notice.setAttribute('role','status');notice.textContent=message;panelBody.append(notice);}
 else routeNote(enough?'Elas vão trabalhar nestes campos, nessa ordem.':'Escolha mais um campo para montar a fila.');
 const list=document.createElement('ol');list.className='route-order';panelBody.append(list);
 for(const [i,stop] of d.stops.entries()){
  const li=document.createElement('li'),label=document.createElement('div'),title=document.createElement('strong'),details=document.createElement('small');
  title.textContent='Campo '+stop.id;
  details.textContent=stop.sow?CROPS[stop.crop]+(stop.hold?' · Esperar a colheita':''):'Só preparar a terra';
  label.append(title,details);
  const edit=flatButton('Mudar',()=>routeChooseCrop(d,i,stop.id));edit.setAttribute('aria-label','Mudar o que fazer no campo '+stop.id);
  li.append(label,edit);list.append(li);
 }
 const add=flatButton(available?'Escolher outro campo':'Criar outro campo',()=>{
  if(available)routeChooseField(d,d.stops.length);else routeCreateField(d,d.stops.length);
 },!enough);
 const primary=flatButton(resuming?'Continuar trabalho':'Começar trabalho',()=>{
  const plan=helpers.itinerary();
  const unchanged=plan&&plan.repeat===d.repeat&&JSON.stringify(plan.stops)===JSON.stringify(d.stops);
  if(!unchanged&&!helpers.setSequence(d.stops,d.repeat)){routeReview(d,'Algum campo já tem outra planta crescendo. Toque em Mudar e escolha a planta que já está lá.');return;}
  if(looseGrain){lines('Engate uma plataforma antes de iniciar a rota.');return;}
  if(helpers.enableSequence(true)){routeDraft=null;save();routeLive(d.origin);}
 },true);
 if(enough)routeButtons(primary);
 if(d.stops.length<12)routeButtons(add);
 if(helpers.activeId!==null&&enough)routeNote('Começar a fila pausa o trabalho que já está rodando em outro campo.');
 if(enough){
  const opts=routeMore('Mais opções'),label=document.createElement('label'),repeat=document.createElement('input');
  repeat.type='checkbox';repeat.checked=d.repeat;repeat.onchange=()=>{d.repeat=repeat.checked;};
  label.className='route-repeat';label.append(repeat,' Recomeçar a fila quando terminar');opts.append(label);
 }
 routeButtons(flatButton('Voltar aos ajudantes',()=>configureHelpers(d.origin)));
}
function syncItinerary(){
 const origin=Number(panel.dataset.itinerary);
 if(!origin)return;
 if(!helpers.itineraryRunning){routeDraft=null;routeReview(rememberRoute(origin),'Pronto! Os grãos ficaram nas docas dos campos.');return;}
 for(const line of panelBody.querySelectorAll('[data-worker]')){
  const st=helpers.itineraryStatus(line.dataset.worker);
  if(st)uiText(line,(st.id?'Campo '+st.id+' · ':'')+(simpleWork[st.kind]??HELPER_LABELS[st.kind]??'Esperando a vez'));
 }
}
function pauseHelpers(){
 implementHelper?.reset();largeRack?.raise();if(largeRack&&tractorPose)largeTools?.render(largeRack,tractorPose,.1);
 if(helpers.itineraryRunning){helpers.enableSequence(false);routeDraft=null;clearHelperCombine();save();return;}
 const id=helpers.activeId;if(id===null)return;
 helpers.enable(id,false);clearHelperCombine();save();
}
function syncFieldStatus(){
 if(!panel.open)return;
 if(panel.dataset.flourOrder){syncFlourOrder();return;}
 if(panel.dataset.trial){syncTrialDialog();return;}
 if(panel.dataset.itinerary){syncItinerary();return;}
 const helperId=Number(panel.dataset.helpers);if(helperId){syncHelperStatus(helperId);return;}
 const id=Number(panel.dataset.field);if(!id)return;
 syncHelperStatus(id);
 const p=farm.get(id);if(!p)return;
 const phase=farm.stage(p);
 if(phase!==panel.dataset.phase){inspect(id);return;}
 const node=panelBody.querySelector('.field-time'),seconds=farm.secondsLeft(p);
 if(node)uiText(node,seconds?growTime(seconds)+' até colher':'');
 const wet=irrigation&&panelBody.querySelector('.field-irrigation');if(wet)uiText(wet,irrigationStatus(p));
}
function storeView(){previousView={pos:camera.position.clone(),target:orbit.target.clone()};}
function enter(name,title){
 stopFishing();
 el('combineControls').hidden=name!=='combine';implement.disabled=false;
 hideNotice();el('mineControls').hidden=name!=='mineHauler';el('wheelControls').hidden=name!=='bucketwheel';wheelLeft.reset();wheelRight.reset();
 el('mecaVisor').hidden=true;el('mecaJump').hidden=name!=='meca';el('mecaArms').hidden=el('mecaEquip').hidden=el('mecaSawEquip').hidden=name!=='meca';el('mecaEtherBoost').hidden=true;el('mecaEtherEquip').hidden=el('mecaFireEquip').hidden=el('mecaVortexEquip').hidden=name!=='meca'||!isSandbox;mecaLeft.reset();mecaRight.reset();
 el('vehicleRecover').hidden=!isSandbox||name==='walk';
 uiText(el('vehicleRecover'),name==='meca'?'Resetar MECA na Verts':'Recuperar veículo');
 el('towCable').hidden=!(isSandbox&&['tracked','q4','boreal','brasa','medium','tractor'].includes(name));syncTowButton();
 setQuickMenu(false);
 el('fabHitch').hidden=true;el('mediumWarning').hidden=(!fabTractor(name)||name==='tracked')&&name!=='old';
 mode=name;op.dataset.mode=name;quickNoticeUntil=0;el('vehicleQuickNotice').hidden=true;exitNoticeUntil=0;
 uiText(el('exit'),name==='walk'?'Ver mapa da fazenda':name==='plane'?'Sair do avião':'Sair do veículo');orbit.enabled=false;drivingTouch.splitPedals(name==='raptor'||name==='utv');raptorPedals.reset();
 el('handChoose').hidden=true;el('backhoeMode').hidden=el('backhoeLegs').hidden=true;el('excSetup').hidden=name!=='excavator';el('auxTool').hidden=true;el('handTool').hidden=true;el('walkStick').hidden=name!=='walk';el('driveTouch').hidden=name==='walk'||name==='plane'||name==='excavator'||name==='bucketwheel';planeControls.hidden=name!=='plane';el('planeTools').hidden=name!=='plane';el('hud').hidden=true;hint.hidden=true;op.hidden=false;
 uiText(el('operationTitle'),title);el('inspectWalk').hidden=name!=='walk';implement.hidden=name!=='drive'&&name!=='combine';unload.hidden=true;tractorCamera.hidden=true;for(const b of worksButtons)b.hidden=true;loaderTouch.reset();loaderKeys.clear();
 walkingTouch.reset();keys.clear();updateBoardButton();
 engineOn=false;engineCrank=0;syncEngine();
 if(driving()&&name!=='bicycle')vehicleQuickNotice('Toque em Ligar para dar a partida.');
}
function leave(reopen=false,parkOnFoot=false){
 closeBoard();closeService();
 stopFishing();el('fishStart').hidden=true;
 if(aux?.fab?.busy){vehicleQuickNotice('Aguarde o engate terminar.');return;}
 if(towing.cable){releaseTow();save();}
 if(isSandbox){handActive=false;handCell=-1;handSwing=null;handTools?.use(null,0);el('handChoose').hidden=true;}
 if(isCampaign){
  if(walk)campWalker={...walk};
  if(!parkOnFoot&&isCompact()&&Math.abs(compactDrive?.pose.speed??0)<=.24){
   const q=compactDrive.pose;
   for(const dx of [1,-1,2,-2])if(canWalk(q.x+dx,q.z)){campWalker={x:q.x+dx,z:q.z,yaw:0,pitch:-.32};break;}
  }
  careerHint=null;if(campMarker)campMarker.visible=false;el('handTool').classList.remove('campaign-next');el('inspectWalk').classList.remove('campaign-next');
  handActive=false;handCell=-1;handSwing=null;handTools?.use(null,0);el('handTool').hidden=true;
 }
 if(isRaptor()){
  if(raptorDrive.state.airborne||raptorDrive.state.recovering||raptorDrive.state.loopAngle!==null||Math.abs(raptorDrive.state.speed)>.22){raptorSay('Pare a picape antes de sair.');return;}
  delete document.body.dataset.raptorDriving;camera.up.copy(worldUp);
  for(const b of raptorControls)b.hidden=true;raptorRecover.hidden=true;
  raptorHeld.clear();raptorPointers.clear();raptorMesh.setInterior(false);setRaptorScreen();save();
 }
 if(isCompact()){
  if(Math.abs(compactDrive?.pose.speed??0)>.24){smallMessage('Solte o acelerador e pare antes de sair.');return;}
  compactDrive=null;compactRack?.raise();compactTools?.render(compactRack,compactHaul.pose,.1);compactHitch.hidden=compactTip.hidden=compactWork.hidden=yardGuide.hidden=true;save();
 }
 compactSwitch.hidden=cartUnload.hidden=true;
 if(isTruck()){
  if(!haul.active&&Math.abs(haul.pose?.speed??0)>.34){sayTruck('Solte o acelerador e pare antes de sair.');return;}
  truckDrive=null;truckMesh?.setInterior(false);truckMap.hidden=truckLoad.hidden=truckDrop.hidden=truckRoute.hidden=truckItem.hidden=true;
  save();
 }
 if(aux?.id==='meca'&&(aux.controller.jumping||aux.grip.held)){uiText(el('operationInfo'),'Aguarde o salto ou solte a carga antes de sair.');return;}
 if(aux?.id==='utv'&&(aux.pose.airborne||aux.pose.rigid?.up<.55||Math.abs(aux.pose.speed)>.24)){uiText(el('operationInfo'),'Pare o UTV em solo firme ou recupere-o para sair.');return;}
 if(aux?.id==='bike'&&(aux.pose.airborne||aux.pose.withinDeck||aux.pose.fallen||Math.abs(aux.pose.speed??0)>.24)){
  uiText(el('operationInfo'),aux.pose.fallen?'Recupere a moto para sair.':'Pare a moto em solo firme para sair.');return;
 }
 if(aux){
  if(aux.id==='mineHauler'){if(Math.abs(aux.pose.speed)>.24||aux.process.locked){vehicleQuickNotice('Pare e baixe a caçamba antes de sair.');return;}aux.process.stop();el('mineControls').hidden=true;}
  if(aux.id==='bucketwheel'){aux.process.stop();aux.controller?.stop();wheelLeft.reset();wheelRight.reset();el('wheelControls').hidden=true;}
  if(aux.id==='meca'){aux.grip.saw.stop(true);aux.grip.vortex.cancel();aux.grip.ether.cancel();aux.visual.saw.chips(null,1);aux.controller.stop();el('mecaVisor').hidden=true;el('mecaJump').hidden=el('mecaArms').hidden=el('mecaEquip').hidden=el('mecaSawEquip').hidden=el('mecaVortexEquip').hidden=el('mecaFireEquip').hidden=el('mecaEtherEquip').hidden=el('mecaEtherBoost').hidden=true;}
  if(aux.id==='backhoe'){resetExcInputs();loaderTouch.reset();el('excControls').hidden=el('excScoop').hidden=earthJoystick.hidden=el('backhoeMode').hidden=el('backhoeLegs').hidden=true;}
  if(aux.id==='excavator'){aux.working=false;aux.goal=null;resetExcInputs();aux.controller?.stop?.();el('excControls').hidden=el('excScoop').hidden=el('excSetup').hidden=true;delete op.dataset.excWork;}
  if(fabTractor(aux.id)||aux.id==='old'){aux.controller=null;aux.pose.speed=aux.pose.steer=0;aux.braking=false;aux.throttle=0;aux.engine=false;aux.crank=aux.failIn=0;}
  if(!aux.fab||!aux.tool)aux.down=false;
  aux.visual.setInterior(false);
  if(['bike','bicycle','utv'].includes(aux.id)){
   aux.visual.setOccupied(false);aux.pose=aux.controller.parkPose?.()??aux.pose;
   aux.controller.dispose?.();aux.controller=null;bikeRecover().hidden=true;
  }
  drawAux(aux,0,0);aux=null;el('auxTool').hidden=true;save();
 }
 if(mode==='plane'){
  if(planeState?.recovery>0){const r=recoveryRunway();if(r)recoverPlane(planeState,r,planeFloor);}
  if(!planeState?.ground||planeState.speed>.45){planeMessage('Pare no chão antes de sair.');return;}
  planeView=null;planeSpraying=false;planeMesh.interior(false);planeMesh.render(planeState,0,false,planeFloor(planeState.x,planeState.z));resetFlightTouch();
  planeControls.hidden=true;uiText(el('exit'),'Voltar');camera.up.set(0,1,0);save();
 }
 const id=drive?.id;
 if(tractorDrive){if(earth.mounted)tractor.configureLoader({arm:-.28,tilt:-.21});loaderTouch.reset();loaderKeys.clear();const {x,z,yaw}=tractorDrive.pose;tractorPose={x,z,yaw};tractorDrive=null;largeRack?.raise();largeTools?.render(largeRack,tractorPose,.1);largeHitch.hidden=largeWork.hidden=yardGuide.hidden=true;save();}
 if(drive){
  const dock=drive.dock;
  if(drive.visual&&(parkOnFoot||compactHaul?.pose)){
   clearParkedCombine();
   lastManualCombine={id:drive.id,x:drive.d.x,z:drive.d.z,yaw:drive.d.yaw};
   drive.visual.setInterior(false);drive.visual.setDockReady(false);
   const p=farm.get(drive.id);drive.visual.render({...gradeTractor(lastManualCombine,'combine'),dt:1,down:false,load:p.tank/harvestTankCapacity(p)});
   parkedManual={visual:drive.visual,dock};
  }else{
   if(parkOnFoot&&isFieldTractor()){const {x,z,yaw}=drive.d;tractorPose={x,z,yaw};}
   drive.visual?.dispose();
  }
  drive=null;visual.setDriving(null);if(dock?.external)env.refreshAgriculture(dock);refresh();save();
 }
 tractorCam=null;applyVehicleSight(null,null);camera.fov=47;camera.updateProjectionMatrix();tractor.setInterior(false);tractor.root.visible=campOwned('tractor');tractor.render(gradeTractor(tractorPose));
 if(farmer)farmer.root.visible=false;if(farmerModel)farmerModel.water.visible=false;if(splash)splash.root.visible=false;
 swimming=false;swim=0;document.body.toggleAttribute?.('data-swimming',false);
 jumpHeight=jumpSpeed=0;
 walk=null;lookDrag=null;mode='map';drivingTouch.reset();walkingTouch.reset();keys.clear();
 el('hud').hidden=false;hint.hidden=false;op.hidden=true;el('careerGuide').hidden=el('careerAction').hidden=el('careerCrop').hidden=el('careerFocus').hidden=el('boardVehicle').hidden=el('readNote').hidden=el('quickDetach').hidden=el('quickDetachLoader').hidden=el('vehicleQuickNotice').hidden=true;orbit.enabled=true;setQuickMenu(false);
 if(previousView){camera.position.copy(previousView.pos);orbit.target.copy(previousView.target);orbit.update();}
 previousView=null;
 if(reopen&&id)inspect(id);
}
function exitOperation(){
 if(drive?.releasing){vehicleQuickNotice('Aguarde a plataforma tocar o chão.');return;}
 if(isCoop){coopConfirmExit();return;}
 if(walk){leave();return;}
 if(mode==='map')return;
 const pose=aux?.controller?.pose??(mode==='plane'?planeState:isCompact()?compactDrive?.pose:
  mode==='drive'||mode==='combine'?drive?.d:tractorState());
 if(!pose)return;
 const note=text=>{exitNotice=text;exitNoticeUntil=last+2600;uiText(el('operationInfo'),text);};
 if(mode==='plane'&&(!pose.ground||pose.recovery>0||pose.speed>.45)){note('Pouse e pare o avião para sair.');return;}
 if(isRaptor()&&(pose.airborne||pose.recovering||pose.loopAngle!==null||pose.rigid&&(pose.rigid.deckContacts||pose.rigid.up<.55))){note('Espere a picape voltar ao chão e parar.');return;}
 if(mode==='utv'&&(pose.airborne||pose.rigid?.up<.55)){note('Pare o UTV em solo firme ou recupere-o.');return;}
 if(mode==='bike'&&(pose.fallen||pose.airborne||pose.withinDeck)){note(pose.fallen?'Recupere a moto para sair.':'Pare a moto em solo firme para sair.');return;}
 if(isTruck()&&haul.active){note('Pause a rota e pare o caminhão para sair.');return;}
 if(mode!=='plane'&&Math.abs(pose.speed??0)>(mode==='raptor'?.22:.24)){note('Pare o veículo para sair.');return;}
 const nearby=[['tractor',campOwned('tractor')?tractorPose:null],['compact',compactHaul?.pose],['truck',haul?.pose],
  ['raptor',ownsRaptor()?raptorDrive?.state:null],['combine',lastManualCombine],
  ...Object.entries(campAux).map(([id,v])=>[id,v.pose]),['combine',helperCombine?combinePark:null],['plane',planeState?.ground?planeState:null]];
 // Exclude the active/overlapping parked representation; the active shape is checked separately.
 const others=nearby.filter(([kind,p])=>p&&!(kind===mode&&Math.hypot(p.x-pose.x,p.z-pose.z)<.1));
 const attachedParts=[[compactRack,compactHaul?.pose],[largeRack,tractorDrive?.pose??tractorPose]];
 const safe=(x,z)=>pedestrianClear(x,z)&&!trailerOccupies(compactHaul?.trailer,x,z,.19)&&
    !attachedParts.some(([rack,at])=>rack&&(rack.ownOccupies(x,z)||rack.attached&&implementContains(rack.getPos(rack.attached,at),x,z)))&&
    !others.some(([kind,p])=>vehicleCovers(kind,p,x,z,.19));
 const spot=findVehicleExit(mode,pose,safe);
 if(!spot){note('Não há espaço livre ao lado. Estacione em outro ponto para sair.');return;}
 leave(false,true);
 if(mode!=='map')return;
 if(isCampaign)campWalker={...spot};
 startWalk(spot);save();
}
function startWalk(spawnPose=null){
 closeLands();endLogisticsBuild();setMark(false);closePanel();storeView();
 const x=orbit.target.x,z=orbit.target.z,loc=canWalk(x,z)?{x,z}:map.spawn;
 walk=spawnPose?{...spawnPose}:isCampaign?{...campWalker}:{x:loc.x,z:loc.z,yaw:0,pitch:-.17};
 requestFarmer();pickFarmer();
 walk=safeWalkPose(walk);handActive=false;handCell=-1;handSwing=null;
 enter('walk',isCampaign?'Campanha · A pé':'Exploração a pé');uiText(el('operationInfo'),'Analógico para andar · Arraste a visão para olhar');applyWalkCamera();if(isCampaign)campaignWalkStatus();else if(isSandbox)syncSandboxHand();updateBoardButton();
}
// Chão firme. Vagas, saídas de veículos e pontos de entrega continuam usando só ele.
function canWalk(x,z){
 if(footSolid(x,z))return false;
 const i=world.idx(Math.round(x),Math.round(z));
 return ((isSandbox||!world.waterAt(i))&&(riverTrial?.depth(x,z)??0)<.38)||(!isSandbox&&!!world.publicRoads.mask[i]);
}
// A pé também se entra na água: no raso ele caminha, no fundo nada.
function canRoam(x,z){return !footSolid(x,z);}
function bridged(x,z){return !isSandbox&&!!world.publicRoads.mask[world.idx(Math.round(x),Math.round(z))];}
// Leito desenhado do rio na Carreira, já com o que foi escavado ou aterrado. null em terra e no Sandbox.
function riverFloor(x,z){const y=isSandbox||bridged(x,z)?null:env?.riverBed(x,z)??null;return y===null?null:y+(earth?.height(x,z)??0);}
function footWater(x,z){return bridged(x,z)?0:openWater(x,z);}
// Água sem contar as pontes, que passam por cima dela.
function openWater(x,z){
 const bed=riverFloor(x,z);
 if(bed!==null)return Math.max(0,riverLevel(world,x,z)-bed);
 const d=riverTrial?.depth(x,z)??0;if(d||!riverTrial)return d;
 // Na borda a água entra meia célula no vizinho seco.
 const wet=riverTrial.active(),near=(a,b)=>wet.has(world.idx(Math.round(x+a),Math.round(z+b)));
 return near(.5,0)||near(-.5,0)||near(0,.5)||near(0,-.5)?Math.max(0,riverLevel(world,x,z)-(earth?.height(x,z)??0)):0;
}
function footGround(x,z){return riverFloor(x,z)??earth?.height(x,z)??0;}
function footSolid(x,z){
 if(headerObstacle(x,z,.12))return true;
 if(marketView?.blocks(x,z))return true;
 if(verts?.blocks(x,z)||shed?.blocks(x,z))return true;
 if(sandboxTrees?.blocks(x,z,.18,env.treePresent)||env?.movedStoneObstacles(x,z,.18).some(q=>Math.hypot(x-q.a.x,z-q.a.z)<q.radius+.12))return true;
 const i=world.idx(Math.round(x),Math.round(z));
 return i<0||(!isSandbox&&(world.grid[i]||world.publicRoads.buildings[i]))||(campHome||isSandbox||verts?.yard(x,z)||shed?.yard(x,z)?world.agroSolids.has(i):baseAgroBlock(i))||env.blocksCamera(x,z)||campHome&&houseBlocks(campHome,x,z);
}
// A câmera e o salto são transitórios. O save continua guardando apenas a pose a pé.
let swim=0,swimming=false,splash=null,splashNext=0,splashSide=1,splashFeet=0;
let farmer,farmerBase=null,farmerModel=null,thirdPerson=true,jumpHeight=0,jumpSpeed=0,walkHeading=0;
// farmerBase é o fazendeiro de peças: vale enquanto o modelo novo carrega e se ele falhar.
function requestFarmer(){
 if(farmerModel||isCoop)return;
 loadFarmer().then(assets=>{
  if(farmerModel)return;
  farmerModel=createFarmer(assets);farmerModel.root.visible=false;scene.add(farmerModel.root,farmerModel.water);
  if(campArrival==='cinematic')campFilm?.setActor(farmerModel);
 }).catch(e=>console.warn('Fazendeiro animado indisponível; o jogo segue com o modelo anterior.',e?.message));
}
function pickFarmer(){
 if(farmer&&(farmer===farmerModel||!farmerModel||jumpHeight>0))return;
 const next=farmerModel??(farmerBase??=criarFazendeiro());
 if(farmer&&farmer!==next)farmer.root.visible=false;
 farmer=next;farmer.root.userData.wholeShadow=true;if(!farmer.root.parent)scene.add(farmer.root);
}
// Mostra na mão do personagem a ferramenta em uso; guardar tira o objeto no mesmo quadro.
function carryTool(){
 if(!farmerModel||farmer!==farmerModel)return;
 const tool=swim>.2?null:handSwing?.tool??(!handActive?null:isSandbox?sandboxHandMode:handTask(farm.get(starterId)));
 farmerModel.setTool(tool,handSwing?.t??null);
}
function jumpWalk(){
 if(walk&&!fishing.active&&!panel.open&&!handSwing&&!swimming&&!jumpHeight&&!jumpSpeed&&!(campHome&&insideHouse(campHome,walk.x,walk.z)))jumpSpeed=3.35;
}
function switchWalkView(){
 if(!walk)return;
 thirdPerson=!thirdPerson;applyWalkCamera();
}
// Altura dos pés ou, nadando, da linha da água. Também solta os anéis e as gotas.
function waterStep(dt,distance,ground,falling){
 const {x,z}=walk,depth=footWater(x,z),level=ground+depth,feet=ground+jumpHeight;
 const was=swimming;swimming=jumpHeight<.05&&deepEnough(footWater,x,z,was);
 swim=dt?swim+(Number(swimming)-swim)*(1-Math.exp(-dt*7)):Number(swimming);if(Math.abs(swim-Number(swimming))<.01)swim=Number(swimming);
 document.body.toggleAttribute?.('data-swimming',swimming);
 const base=feet+(level-feet)*swim;
 if(!splash){if(depth<.05)return base;splash=createSplash();scene.add(splash.root);}
 if(dt&&depth>.14){
  // Queda na água: um anel grande e gotas altas.
  if(splashFeet>level+.02&&feet<=level&&falling){splash.ripple(x,level,z,.8,1.3);splash.splash(x,level,z,16,1.5);splashNext=.3;}
  splashNext-=dt;
  if(splashNext<=0){
   const a=walkHeading,s=Math.sin(a),c=Math.cos(a),v=distance/dt;splashSide*=-1;
   if(v<.15){splashNext=swimming?1:2.2;splash.ripple(x,level,z,.55,1.7);}
   else if(swimming){ // mão que entra à frente e pés que batem atrás
    splashNext=.30;splash.ripple(x+s*.34+c*.13*splashSide,level,z+c*.34-s*.13*splashSide,.30,.9);splash.ripple(x-s*.45,level,z-c*.45,.42,1.2);
    splash.splash(x-s*.50,level,z-c*.50,4,.8);splash.splash(x+s*.36+c*.14*splashSide,level,z+c*.36-s*.14*splashSide,2,.6);
   }else{splashNext=.26;splash.ripple(x+c*.07*splashSide,level,z-s*.07*splashSide,.20+depth*.9,1);splash.splash(x,level,z,2,.5+depth);}
  }
 }
 splashFeet=feet;
 splash.root.visible=true;splash.update(dt);
 return base;
}
function applyWalkCamera(dt=0,dx=0,dz=0){
 const {x,z,yaw,pitch}=walk,ground=footGround(x,z)+(campHome?houseFloor(campHome,x,z):0)+(marketView?.floor(x,z)??0)+(verts?.inside(x,z)?.115:verts?.yard(x,z)?.004:0)+(shed?.floor(x,z)??0);
 const airborne=jumpHeight>0||jumpSpeed>0;
 if(airborne){
  jumpHeight=Math.max(0,jumpHeight+dt*(jumpSpeed-5*dt));
  jumpSpeed=jumpHeight?jumpSpeed-10*dt:0;
 }
 const distance=Math.hypot(dx,dz),base=waterStep(dt,distance,ground,airborne&&jumpSpeed<=0);
 // No golpe ele olha para a célula; parado, para onde a câmera aponta.
 walkHeading=distance>.0001?Math.atan2(dx,dz):handSwing?handSwing.angle:fishing.active?fishAngle:postLook?Math.atan2(postLook.x-x,postLook.z-z):Math.PI-yaw;
 pickFarmer();carryTool();farmer.root.position.set(x,base,z);
 farmer.update(dt,distance,walkHeading,jumpHeight>0&&!swimming,airborne&&!jumpHeight,farmer===farmerModel?swim:0);
 // O modelo antigo não tem nado: fica em pé, com a água no peito.
 if(farmer!==farmerModel)farmer.root.position.y-=.62*swim;
 // O modelo antigo não tem ferramenta na mão: com ele, o trabalho segue em primeira pessoa.
 const fly=thirdPerson&&(farmer===farmerModel||!handActive&&!handSwing&&!fishing.active)&&!(campHome&&insideHouse(campHome,x,z));
 const sx=Math.sin(yaw),cz=Math.cos(yaw);
 let back=0;
 if(fly){
  // Aproxima a câmera quando há obstáculos entre o jogador e a lente.
  const limit=2.35*Math.cos(pitch)*(1+(camera.aspect<1?.38:-.24)*postZoom)*(1-sceneEye);
  for(let d=.28;d<=limit;d+=.28){
   const px=x-sx*d,pz=z+cz*d;
   if(env.blocksCamera(px,pz)||campHome&&houseBlocks(campHome,px,pz)||marketView?.blocks(px,pz)||verts?.blocks(px,pz)||shed?.blocks(px,pz))break;
   back=d;
  }
 }
 farmer.root.visible=back>.6;
 const eye=.68-.40*swim;
 uiText(el('walkCamera'),thirdPerson?'1ª pessoa':'3ª pessoa');
 if(farmer.root.visible){
  const px=x-sx*back,pz=z+cz*back;
  camera.position.set(px,Math.max((earth?.height(px,pz)??0)+.27,swim>.2?base+.10:-9,base+eye-back*Math.tan(pitch)),pz);
  walkLook.set(x,base+eye,z);
 }else{
  const face=.92+(SWIM.eye-.92)*swim;
  camera.position.set(x,base+face,z);
  walkLook.set(x+sx*Math.cos(pitch),base+face+Math.sin(pitch),z-cz*Math.cos(pitch));
 }
 if(fishing.active)showCatch(x,base,z);
 camera.lookAt(walkLook);
}
function moveWalk(dt,dirs){
 if(orderView){holdBoard(dt,dirs);return;}
 if(keepView){holdKeep(dt,dirs);return;}
 if(servicing){holdService(dt);return;}
 if(washing){holdWash(dt,dirs);return;}
 const oldX=walk.x,oldZ=walk.z;
 tickSwing(dt);
 const {x:a,forward:b}=walkingTouch.state.held?walkingTouch.state:walkKeyAxes(dirs);
 if(fishing.active&&Math.hypot(a,b)>.35)stopFishing();
 if((a||b)&&!handSwing&&!fishing.active){
  const s=Math.sin(walk.yaw),c=Math.cos(walk.yaw),v=dt*(swimming?SWIM.speed:wadeSpeed(3.1,jumpHeight>0?0:footWater(walk.x,walk.z)));
  const dx=(a*c+b*s)*v,dz=(a*s-b*c)*v,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.10));
  for(let i=0;i<n;i++){const x=walk.x+dx/n,z=walk.z+dz/n;if(roamClear(x,walk.z))walk.x=x;if(roamClear(walk.x,z))walk.z=z;}
 }
 applyWalkCamera(dt,walk.x-oldX,walk.z-oldZ);
 // Ferramenta não funciona dentro da água: guarda e espera ele sair.
 const wet=swimming||footWater(walk.x,walk.z)>.15;
 if(wet&&handActive&&!handSwing){handActive=false;handCell=-1;if(isSandbox)syncSandboxHand();}
 if(isCampaign){
  campaignHand();useHandTool(handActive?handTask(farm.get(starterId)):null);
  campRefresh-=dt;if(campRefresh<=0){campRefresh=.12;campaignWalkStatus();}}
 if(isSandbox){uiText(el('inspectWalk'),verts?.yard(walk.x,walk.z)?'Inspecionar Verts':marketView?.service(walk.x,walk.z)?'Abrir loja agrícola':'Inspecionar');sandboxHand();useHandTool(handActive?sandboxHandMode:null);}
 carryTool();
 updateFishing(dt);
}
// Pesca: o botão aparece a pé, perto de rio ou lago. Andar recolhe a linha.
const fishing=createFishing();
let fishView=null,fishSpot=null,fishAngle=0,fishNext=0,fishWater=0,fishYaw=null,fishKept='';
const LOST={early:'Cedo demais! Espere a boia afundar.',late:'O peixe levou a isca.',snap:'A linha arrebentou! Solte quando ele puxar.',away:'O peixe escapou. Segure para recolher.'};
function fishPlace(){
 if(!walk||isCoop||campArrival==='house'||swimming||jumpHeight||jumpSpeed||handActive||handSwing||footWater(walk.x,walk.z)>.2)return null;
 return castSpot(walk,footWater,(x,z)=>footSolid(x,z));
}
function startFishing(){
 const spot=fishPlace();if(!spot){vehicleQuickNotice('Chegue mais perto da água.');return;}
 spot.water=waterKind(spot,openWater);walkingTouch.reset();setQuickMenu(false);fishing.cast(spot);fishing.state.landing=null;fishSpot=spot;fishKept='';
 fishWater=footGround(spot.x,spot.z)+footWater(spot.x,spot.z);fishAngle=Math.atan2(spot.x-walk.x,spot.z-walk.z);
 // A vista gira um pouco para o lado, senão o corpo dele taparia a boia.
 fishYaw=Math.PI-fishAngle-(thirdPerson&&farmer===farmerModel?(camera.aspect<1?.17:.40):0);
 fishView??=createFishingView(scene);if(!splash){splash=createSplash();scene.add(splash.root);}
 document.body.dataset.fishing='';
}
function keepCatch(fish){
 if(!fish)return;
 if(isCampaign){campaign.keepFish(fish);save();}
}
function stopFishing(){
 if(!fishing.active)return;
 keepCatch(fishing.stop());endFishing();
}
function endFishing(){fishView?.hide();fishSpot=null;fishYaw=null;fishNext=0;delete document.body.dataset.fishing;el('fishBox').hidden=true;}
function pressFishing(){
 if(!walk||panel.open)return;
 const s=fishing.state;
 if(s.phase==='idle'){if(!el('fishStart').hidden)startFishing();return;}
 if(s.phase==='catch'){if(s.t>1.3)stopFishing();return;}
 fishing.hold(true);fishing.tap();
}
function bindFishing(){
 const pull=el('fishPull'),off=()=>fishing.hold(false);
 el('fishStart').onclick=()=>{if(!fishing.active)pressFishing();};
 pull.addEventListener?.('pointerdown',e=>{e.preventDefault();pull.setPointerCapture?.(e.pointerId);pressFishing();});
 for(const n of ['pointerup','pointercancel','lostpointercapture'])pull.addEventListener?.(n,off);
 pull.addEventListener?.('contextmenu',e=>e.preventDefault());
 // Leitor de tela e teclado: cada acionamento vale um puxão curto.
 pull.onclick=e=>{if(e?.detail===0){pressFishing();setTimeout(off,450);}};
}
// Na hora do peixe a câmera dá a volta e mostra o fazendeiro de frente.
function showCatch(x,base,z){
 const s=fishing.state;if(s.phase!=='catch'||!farmer.root.visible)return;
 const ease=(a,b)=>{const k=Math.max(0,Math.min(1,(s.t-a)/(b-a)));return k*k*(3-2*k);},k=ease(.25,1)*(1-ease(FISHING.show-.5,FISHING.show));if(!k)return;
 const a=Math.atan2(camera.position.x-x,camera.position.z-z),to=fishAngle+.42,turn=Math.atan2(Math.sin(to-a),Math.cos(to-a)),r=Math.hypot(camera.position.x-x,camera.position.z-z)*(1-k)+(camera.aspect<1?2.15:1.5)*k,at=a+turn*k;
 camera.position.set(x+Math.sin(at)*r,Math.max(camera.position.y*(1-k)+(base+.92)*k,fishWater+.25),z+Math.cos(at)*r);walkLook.y=walkLook.y*(1-k)+(base+(camera.aspect<1?.40:.58))*k;
}
function updateFishing(dt){
 if(!walk)return;
 const s=fishing.state;
 if(!fishing.active){fishNext-=dt;if(fishNext<=0){fishNext=.25;el('fishStart').hidden=!fishPlace();}return;}
 if(fishYaw!==null&&s.phase==='cast'){walk.yaw+=Math.atan2(Math.sin(fishYaw-walk.yaw),Math.cos(fishYaw-walk.yaw))*(1-Math.exp(-dt*5));}
 const body=farmer===farmerModel&&farmer.root.visible?farmer:null;
 // A fase muda antes do desenho: o que se vê é o estado em que o toque vale.
 for(const e of fishing.update(dt)){
  const p=fishView.root.visible?fishView.bobber.position:fishSpot;
  if(e==='plop'){splash.ripple(fishSpot.x,fishWater,fishSpot.z,.5,1.2);splash.splash(fishSpot.x,fishWater,fishSpot.z,6,.8);}
  else if(e==='nibble')splash.ripple(fishSpot.x,fishWater,fishSpot.z,.22,.8);
  else if(e==='bite'){splash.ripple(fishSpot.x,fishWater,fishSpot.z,.6,1.1);splash.splash(fishSpot.x,fishWater,fishSpot.z,8,1);}
  else if(e==='surge'){splash.ripple(p.x,fishWater,p.z,.5,1);splash.splash(p.x,fishWater,p.z,6+Math.round(8*s.fish.fight),.8+.6*s.fish.fight);}
  else if(e==='catch'){splash.ripple(p.x,fishWater,p.z,.8,1.3);splash.splash(p.x,fishWater,p.z,14,1.3);
   const n=isCampaign?campaign.basket().count+1:0;fishKept=isCampaign?'Vale '+trialMoney(s.fish.value)+' no Mercado · '+n+' no cesto':'Solto de volta na água';}
  else if(e==='keep'){stopFishing();return;}
  else if(e==='done'){endFishing();return;}
 }
 const base=farmer.root.position.y;
 fishView.update(dt,s,{at:{x:walk.x,y:base,z:walk.z},heading:body?body.root.rotation.y:Math.PI-walk.yaw,farmer:body,eye:.92,spot:{x:fishSpot.x,y:fishWater,z:fishSpot.z},camera});
 syncFishing();
}
function syncFishing(){
 const s=fishing.state,box=el('fishBox'),reel=s.phase==='reel',danger=reel&&(s.surge||s.tension>.72);box.hidden=false;
 uiText(el('fishText'),s.phase==='cast'?'Lançando…':s.phase==='wait'?'Espere a boia afundar':s.phase==='bite'?'Puxe agora!':s.phase==='hook'?'Fisgou!':reel?(danger?'Solte! Ele está puxando':'Segure para recolher'):
  s.phase==='lost'?LOST[s.why]:s.fish.name+' · '+s.fish.kg.toLocaleString('pt-BR')+' kg');
 const note=el('fishNote');note.hidden=s.phase!=='catch';uiText(note,s.phase==='catch'?fishKept:'');
 el('fishBars').hidden=!reel;
 if(reel){const line=el('fishLine');line.style.width=Math.round(s.tension*100)+'%';line.style.background=s.tension>.72?'#e0523c':s.tension>.45?'#e8b54a':'#8fc46a';el('fishNear').style.width=Math.round(s.progress*100)+'%';}
 const pull=el('fishPull');pull.hidden=['cast','hook','lost'].includes(s.phase);uiText(pull,reel?'Recolher':s.phase==='catch'?'Continuar':'Puxar');
 const alert=s.phase==='bite'?'puxe':danger?'solte':'';if(alert)box.dataset.alert=alert;else delete box.dataset.alert;
}
// ---- Dia e noite ----
let dayClock=null,nightLamp=null,nightMarks=null,nightFigure=null,figureView=null,nightCaller=null,callerView=null,dawn=null,dawnView=null,dawnTraces=null,sleeping=null,litVehicle=null,litSeen=null,lampReady=false,duskTold=false;
const COOP_DAY=(DAY.light+DAY.dark)*1000;
function tickDay(dt){
 if(!dayClock)return;
 if(campArrival!=='cinematic'&&!title?.open){
  const before=dayClock.hour;
  // Na sala de dois jogadores a hora sai do relógio do aparelho: os dois veem o mesmo céu sem trocar mensagem.
  if(isCoop){dayClock=createDayClock({hour:DAY.dawn});for(let left=Date.now()%COOP_DAY/1000;left>0;left-=60)dayClock.tick(Math.min(60,left));}
  else dayClock.tick(dt);
  if(isCampaign&&!duskTold&&walk&&campArrival==='farm'&&before<DAY.dusk+.5&&dayClock.hour>=DAY.dusk+.5){duskTold=true;if(dayClock.nights<2)vehicleQuickNotice('Está anoitecendo. Dá para dormir na cama da cabana.');}
 }
 graphics.setHour(dayClock.hour);
}
function lampSpot(){
 if(walk){
  const first=!thirdPerson,sx=Math.sin(walk.yaw),sz=-Math.cos(walk.yaw);
  const home=campHome&&insideHouse(campHome,walk.x,walk.z),indoors=home||marketView?.service(walk.x,walk.z)||verts?.inside(walk.x,walk.z)||shed?.inside(walk.x,walk.z);
  if(indoors)return {kind:'room',x:home?campHome.x:walk.x,y:home?2.15:2.5,z:home?campHome.z:walk.z};
  const y=(earth?.height(walk.x,walk.z)??0)+.86;
  return {kind:'hand',x:walk.x+sx*.2-sz*.10,y,z:walk.z+sz*.2+sx*.10,dx:sx,dz:sz,dy:first?Math.max(-.6,Math.min(.5,walk.pitch??0))-.05:-.17};
 }
 if(mode==='plane'||mode==='map')return null;
 // Faróis do próprio modelo alcançam pouco: com eles ligados, esta luz reforça o facho; desligados, fica escuro.
 const own=litTarget();if(own&&!(isRaptor()?raptorLights:own===drive?electrics.lightsOn:own.lights))return null;
 const p=tractorState();if(!p||!Number.isFinite(p.x))return null;
 const sx=Math.sin(p.yaw),sz=Math.cos(p.yaw),front=aux?.id==='bicycle'||aux?.id==='bike'?.55:own?2.2:1.35;
 return {kind:'vehicle',x:p.x+sx*front,y:(earth?.height(p.x,p.z)??0)+.72,z:p.z+sz*front,dx:sx,dz:sz,dy:-.12};
}
// Veículo em uso que já tem faróis no modelo.
const litTarget=()=>isRaptor()?raptorDrive:isCombine()&&drive?drive:aux&&(fabTractor(aux.id)||aux.id==='old')?aux:null;
function autoLights(){
 const v=graphics.night>.45?litTarget():null;
 if(litVehicle&&litVehicle.target!==v){litVehicle.off();litVehicle=null;}
 if(v&&v!==litSeen){
  if(isRaptor()){if(!raptorLights){toggleRaptorLights();litVehicle={target:v,off(){raptorLights=false;raptorDrive.state.headlights=false;raptorMesh.render(raptorDrive.state);if(isRaptor())syncRaptorCab();}};}}
  else if(v===drive){if(!electrics.lightsOn){electrics.lightsOn=true;litVehicle={target:v,off(){electrics.lightsOn=false;}};}}
  else if(!v.lights){v.lights=1;if(aux===v)syncAux();litVehicle={target:v,off(){v.lights=0;drawAux(v,0,0);if(aux===v)syncAux();}};}
 }
 litSeen=v;
}
function drawNight(dt){
 const night=graphics.night;
 if(!lampReady&&dayClock&&dayClock.hour>17&&night<.3){lampReady=true;nightLamp?.warm(renderer,camera);}
 autoLights();nightLamp?.update(dt,night,night>.3?lampSpot():null);
 const near=!!campHome&&Math.hypot(camera.position.x-campHome.x,camera.position.z-campHome.z)<MARK_QUIET,inside=!!(campHome&&insideHouse(campHome,camera.position.x,camera.position.z));
 campHomeVisual?.userData.setNight?.(night,inside);boardView?.setNight?.(night);
 updateNightFigure(dt);updateKeep(dt);drawPosts(dt,night);
 if(nightMarks&&campArrival==='farm')nightMarks.update(dayClock.hour,dayClock.nights,!near||inside||!!sleeping);
}
const MARK_QUIET=11,BED={x:-.72,z:-.72,r:.62};
function nearBed(){
 if(!isCampaign||campArrival!=='farm'||!walk||!campHome||!dayClock?.canSleep||!insideHouse(campHome,walk.x,walk.z))return false;
 const p=worldPoint(campHome,walk.x,walk.z);return Math.hypot(p.x-BED.x,p.z-BED.z)<BED.r;
}
function startSleep(){
 if(sleeping||!nearBed())return false;
 sleeping={t:0,done:false};keys.clear();walkingTouch.reset();lookDrag=null;el('sleepFade').hidden=false;return true;
}
// Uma única noite o jogador acorda de madrugada, virado para a janela ao lado da cama. Pode voltar a dormir em seguida.
const BEDSIDE={x:-.34,z:-.42},SILL={x:-.92,z:.40},WINDOW={x:-1.89,z:.53};
function stirAwake(){
 if(!nightFigure||!campHome||!walk||!darkNights()||!nightFigure.wakes(dayClock.nights))return false;
 const at=localPoint(campHome,SILL.x,SILL.z),places=[],base=Math.atan2(WINDOW.x-SILL.x,WINDOW.z-SILL.z);
 // Só lugares vistos pelo vidro, do mais indicado ao mais distante do centro.
 for(const d of [5.8,6.6,7.5,8.5])for(const turn of [0,.05,-.05,.10,-.10,.15,-.15,.20,-.20])places.push(localPoint(campHome,SILL.x+Math.sin(base+turn)*d,SILL.z+Math.cos(base+turn)*d));
 const eye=new T.Vector3(at.x,houseFloor(campHome,at.x,at.z)+.9,at.z),spot=places.find(q=>animalClear(q.x,q.z,FIGURE.radius)&&!houseBlocks(campHome,q.x,q.z,true)&&figureOpen(at,q)&&[1.05,.7,.35].every(y=>!figureHidden(eye,q,y,true)));
 if(!spot||!nightFigure.stir(at,[spot],dayClock.nights))return false;
 dayClock.stir(FIGURE.stir);const f=nightFigure.figure;walk.x=at.x;walk.z=at.z;walk.yaw=Math.atan2(f.x-at.x,-(f.z-at.z));walk.pitch=-.05;return true;
}
// ---- Um amanhecer só, depois de tudo: quem dorme acorda um pouco antes da luz, virado para a porta.
const DOORWAY={x:.02,z:.95},DAWN_SPOTS=[[.10,4.2],[.30,4.2],[-.10,4.3],[.10,4.7],[.35,4.7],[.20,3.8],[-.15,4.8],[.10,5.1],[.50,4.4]];
const dawnReady=()=>!!dawn&&!!campHome&&campArrival==='farm'&&darkNights()&&dawn.due(dayClock.nights,!!posts?.lit&&posts.lit===posts.list.length&&!!nightCaller?.met&&!!keepsake?.opened)&&!nightFigure?.figure&&!nightCaller?.figure;
const dawnPlaces=()=>DAWN_SPOTS.map(([x,z])=>localPoint(campHome,x,z)).filter(q=>animalClear(q.x,q.z,DAWN.radius));
function stirDawn(){
 if(!walk||!dawnReady()||!dawn.wakes)return false;
 const at=localPoint(campHome,DOORWAY.x,DOORWAY.z),eye=new T.Vector3(at.x,houseFloor(campHome,at.x,at.z)+.9,at.z);
 const spot=dawnPlaces().find(q=>figureOpen(at,q)&&[1.0,.7,.4].every(y=>!figureHidden(eye,q,y,true)));
 if(!spot||!dawn.appear(at,[spot],dayClock.nights,campHome,true))return false;
 // Passaram-se horas: o tempo abriu.
 if(weather)weather=createWeather({version:1,kind:'clear',remaining:100});
 dayClock.stir(DAWN.stir);walk.x=at.x;walk.z=at.z;walk.yaw=Math.atan2(spot.x-at.x,-(spot.z-at.z));walk.pitch=-.05;return true;
}
// Onde o chapéu fica: em cima do barril, com um caminho livre até lá.
let dawnPeg=null,dawnWait=0;
function dawnHat(){
 if(dawnPeg)return dawnPeg;const q=localPoint(campHome,CABIN.barrel.x,CABIN.barrel.z);campHomeVisual.updateMatrixWorld(true);
 figureRay.far=4;figureRay.set(figureEye.set(q.x,earth.height(q.x,q.z)+1.1,q.z),figureAim.set(0,-1,0));const hit=figureRay.intersectObject(campHomeVisual,true).find(h=>h.object.visible);
 return dawnPeg={x:q.x,z:q.z,y:(hit?.point.y??earth.height(q.x,q.z)+.55)+.046,yaw:campHome.yaw+.5};
}
function dawnPath(from){
 const at=dawnHat(),stand=[[1.16,3.10],[1.34,2.55]].map(([x,z])=>localPoint(campHome,x,z));let a=from;
 for(const b of stand){const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.15);for(let i=1;i<=n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(!canWalk(x,z)||houseBlocks(campHome,x,z)||animalCars.some(v=>Math.hypot(v.x-x,v.z-z)<.95))return null;}a=b;}
 return {stand,at};
}
function updateDawn(dt,p,ground){
 if(!dawn||!campHomeVisual)return;
 const h=dayClock.hour;
 if(!dawn.figure&&!dawn.done&&p&&!p.inside&&h>=DAWN.from&&h<DAWN.until&&!sleeping&&(dawnWait-=dt)<=0){
  dawnWait=2;const d=Math.hypot(p.x-campHome.x,p.z-campHome.z);
  if(d>6&&d<26&&!raining&&dawnReady())dawn.appear(p,dawnPlaces().filter(q=>!animalSight.containsPoint(animalPoint.set(q.x,earth.height(q.x,q.z)+.8,q.z))||figureHidden(camera.position,q,.9)),dayClock.nights,campHome);
 }
 const was=dawn.figure?.state,before=dawn.done,sun=skyArc(6.2),peg=was==='hat'&&dawn.figure.time>DAWN.hat-.2?dawn.figure.way??=dawnPath(dawn.figure):dawn.figure?.way;
 const a=dawn.update(dt,h,p,q=>dawnSeen(q.x,q.z),{sun:Math.atan2(sun.x,sun.z),peg});
 if(a?.state==='turn'&&was==='wait'){sceneLook=70;sceneFree=69.5;}
 if(dawn.done&&!before&&!saveLocked)save();
 if(a||dawnView)(dawnView??=createDawnVisitView(scene,{ground})).update(dt,a,a?dawnHat():null);
 if(dawn.done&&!dawnTraces){const v=villageSite(world),x=v&&v.x-9.2,z=v&&v.z+8.23;dawnTraces=createDawnTraces(scene,{hat:dawnHat(),grave:v?{x,y:earth.height(x,z),z}:null});}
 if(dawnTraces){dawnTraces.cap.visible=!a||a.down>=.7;dawnTraces.update(dt,nightness(h));}
}
// Com a hora do dia travada no claro, a noite não escurece a tela e nada disso aparece.
const darkNights=()=>['auto','night'].includes(gfx.time);
// Nada sólido entre os dois. A parede da própria cabana não conta: quem decide é a janela.
function figureOpen(a,b){
 const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.4);
 for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(campHome&&Math.hypot(x-campHome.x,z-campHome.z)<2.9)continue;if(footSolid(x,z))return false;}
 return true;
}
// Copa, pedra ou construção na frente: um raio até o corpo dele. house: conta também a parede, menos o vidro.
const figureEye=new T.Vector3(),figureRay=new T.Raycaster(),figureAim=new T.Vector3();
function figureHidden(eye,q,y,house=false){
 figureAim.set(q.x,earth.height(q.x,q.z)+y,q.z).sub(eye);figureRay.far=figureAim.length()-.3;figureRay.set(eye,figureAim.normalize());figureRay.camera=camera;
 const solid=scene.children.filter(o=>o.visible&&['decorative_environment','jazidas cenográficas','caminhao-velho'].includes(o.name));if(house)solid.push(campHomeVisual);
 return figureRay.intersectObjects(solid,true).some(h=>h.object.visible&&h.object.name!=='Vidros'&&!h.object.isSprite);
}
const sightOf=who=>{let next=0,shown=false;return (x,z)=>{
 if(!animalSight.containsPoint(animalPoint.set(x,earth.height(x,z)+1,z)))return false;
 const f=who();if(!f||f.x!==x||f.z!==z)return true;
 if(last>=next){next=last+400;shown=[.85,1.05,.55].some(y=>!figureHidden(camera.position,f,y));}
 return shown;
};};
const figureSeen=sightOf(()=>nightFigure.figure),callerSeen=sightOf(()=>nightCaller.figure),dawnSeen=sightOf(()=>dawn.figure);
// No encontro dos dois, a câmera vai até os olhos do fazendeiro e olha para eles. Andar ou arrastar a tela cancela.
let sceneLook=0,sceneEye=0,sceneLens=0,sceneFree=8.2;
// O corpo inteiro à vista, e não só o meio: pernas, peito e cabeça, com folga dos dois lados.
function wholeBody(eye,q,top,wide){
 const d=Math.hypot(q.x-eye.x,q.z-eye.z)||1,sx=-(q.z-eye.z)/d*wide,sz=(q.x-eye.x)/d*wide;
 return [[0,top],[0,.7],[1,top],[-1,top],[1,.55],[-1,.55],[0,.3]].every(([k,y])=>!figureHidden(eye,{x:q.x+sx*k,z:q.z+sz*k},y));
}
function guardScene(foe,at){
 // Só vale se o jogador puder ver os dois: quem chama e o ponto onde o outro vai parar.
 const eye=figureEye.set(at.x,earth.height(at.x,at.z)+.9,at.z);
 if(!walk||swimming||jumpHeight||!animalSight.containsPoint(animalPoint.set(foe.x,eye.y,foe.z))||!wholeBody(eye,foe,1.06,.16))return false;
 for(const side of [1,-1]){
  const to=guardSpot(at,foe,side);if(!wholeBody(eye,to,1.16,.36)||!nightFigure.guard(at,foe,dayClock.nights,to))continue;
  sceneLook=9;sceneFree=8.2;return true;
 }
 return false;
}
function turnToScene(dt){
 sceneEye+=((sceneLook>0?1:0)-sceneEye)*(1-Math.exp(-dt*3));if(sceneEye<.004&&!(sceneLook>0))sceneEye=0;
 if(!walk||mode!=='walk'){sceneEye=sceneLook=sceneLens=0;return;}
 // A lente aproxima um pouco e volta exatamente ao que era.
 if(sceneEye){sceneLens||=camera.fov;camera.fov=sceneLens*(1-(camera.aspect<1?.12:.34)*sceneEye);camera.updateProjectionMatrix();}else if(sceneLens){camera.fov=sceneLens;sceneLens=0;camera.updateProjectionMatrix();}
 if(!(sceneLook>0))return;sceneLook-=dt;
 const a=dawn?.figure??nightCaller?.figure,b=nightFigure?.figure,move=walkingTouch.state.held||keys.size>0;
 if(!walk||lookDrag||mode!=='walk'||move&&sceneLook<sceneFree||!a&&(!b||b.state==='leave')){sceneLook=Math.min(sceneLook,0);return;}
 if(a&&a===dawn?.figure&&!dawnSeen(a.x,a.z))return; // uma parede no meio: o olhar espera
 const q=a&&b?{x:(a.x+b.to?.x)/2||a.x,z:(a.z+b.to?.z)/2||a.z}:a??b,k=1-Math.exp(-dt*2.6);walk.yaw=turnTo(walk.yaw,Math.atan2(q.x-walk.x,-(q.z-walk.z)),k);walk.pitch+=((a&&a===dawn?.figure?Math.atan2(earth.height(a.x,a.z)+.56-camera.position.y,Math.hypot(a.x-walk.x,a.z-walk.z)):-.02)-walk.pitch)*k;
}
function updateNightFigure(dt){
 if(!nightFigure||campArrival!=='farm')return;
 const me=mapPlayer(),p=me&&mode!=='plane'&&darkNights()?{x:me.x,z:me.z,vehicle:mode!=='walk',inside:mode==='walk'&&(insideHouse(campHome,me.x,me.z)||!!marketView?.service(me.x,me.z)||!!verts?.inside(me.x,me.z)||!!shed?.yard(me.x,me.z))}:null;
 // Com os três postes acesos, quem chama da mata não volta, e o outro fica mais à vontade.
 const calm=!!nightCaller?.met&&posts?.lit===3,opened=!!keepsake?.opened,ground=(x,z)=>footGround(x,z)+surfaceLift(x,z);
 const q=nightCaller?.update(dt,dayClock.hour,dayClock.nights,p,callerSeen,{opened,calm:calm||!!dawn?.done,lamps:posts?.list.filter(q=>q.step===4)??[],home:campHome,avoid:animalPlaces.filter(q=>q.kind==='shop'||q.kind==='market'||q.kind==='workshop')},guardScene);
 turnToScene(dt);
 updateDawn(dt,p,ground);
 if(q||callerView)(callerView??=createNightCallerView(scene,{ground})).update(dt,q);
 const f=nightFigure.update(dt,dayClock.hour,dayClock.nights,p,figureSeen,{calm,hold:!!dawn?.done||!!dawn?.figure||!!q||!!nightCaller?.due(dayClock.hour,dayClock.nights,opened,calm)});
 if(f||figureView)(figureView??=createNightFigureView(scene,{ground})).update(dt,f,camera);
}
function tickSleep(dt){
 if(!sleeping)return;
 const s=sleeping,veil=el('sleepFade');s.t+=dt;keys.clear();walkingTouch.reset();
 if(!s.done&&s.t>=1.25){s.done=true;if(!stirAwake()&&!stirDawn()){dawn?.cancel();dayClock.sleep();updateKeep(0);}save();}
 veil.style.opacity=String(Math.max(0,Math.min(1,s.t<1.25?s.t/1:(3.3-s.t)/1.2)));
 if(s.t>=3.3){sleeping=null;veil.hidden=true;vehicleQuickNotice((dayClock.hour<DAY.dawn?'São ':'Bom dia. São ')+hourText(dayClock.hour)+'.');}
}
// ---- A caixa na cabana: aparece numa manhã, sem aviso, e pode ser aberta quantas vezes quiser.
let keepsake=null,keepsakeView=null,keepView=null,keepArea={u0:.02,u1:.8,v0:.04,v1:.96},keepFirst=true;
const faceKeep=()=>{const q=localPoint(campHome,KEEP.spot.x,KEEP.spot.z);walk.yaw=Math.atan2(q.x-walk.x,-(q.z-walk.z));walk.pitch=-.52;};
function updateKeep(dt){
 if(!keepsake||!campHomeVisual||campArrival!=='farm')return;
 const asleep=!!sleeping?.done,far=!walk||Math.hypot(walk.x-campHome.x,walk.z-campHome.z)>KEEP.away;
 if(keepsake.update(dayClock.hour,dayClock.nights,nightFigure?.met||nightFigure?.woke,asleep||far||keepFirst)&&asleep&&walk)faceKeep();
 keepFirst=false;
 if(!keepsake.here)return;
 keepsakeView??=createKeepsakeView(campHomeVisual.userData.inside,{wood:campHomeVisual.userData.grain,photo:'./modelos/foto-antiga.webp?v=001'});
 keepsakeView.update(dt,!!keepView,keepView?.held??null,camera,keepArea);
}
// Perto da caixa e mais perto dela que do travesseiro; fechada, ela chama mais.
function keepNear(){
 if(!keepsake?.here||!walk||!campHome||campArrival!=='farm'||sleeping||!insideHouse(campHome,walk.x,walk.z))return false;
 const p=worldPoint(campHome,walk.x,walk.z);if(!keepsake.near(p.x,p.z))return false;
 return !nearBed()||Math.hypot(p.x-KEEP.spot.x,p.z-KEEP.spot.z)*(keepsake.opened?1:.6)<Math.hypot(p.x-BED.x,p.z-BED.z);
}
function openKeep(){
 if(keepView||!keepsakeView||!keepsake.open())return;
 keepView={t:0,held:null,from:camera.position.clone(),turn:camera.quaternion.clone()};
 handActive=false;walkingTouch.reset();keys.clear();lookDrag=null;document.body.dataset.keep='true';el('keepCard').hidden=false;el('readNote').hidden=el('boardVehicle').hidden=true;holdItem(null);if(!saveLocked)save();
}
function closeKeep(){
 if(!keepView)return;keepView=null;el('keepCard').hidden=true;delete document.body.dataset.keep;if(walk)applyWalkCamera();
}
const keepButton=id=>el('keep-'+id);
const KEEP_TEXT={foto:'Foto antiga: um homem de barba e chapéu, com uma corda amarrada na cintura, em frente a esta cabana.',carta:LETTER.join(' '),medalha:'Medalha com o nome Moraes.',corda:'Um pedaço de corda grossa.'};
function holdItem(id){
 if(!keepView)return;keepView.held=id===keepView.held?null:id;
 for(const q of KEEP_ITEMS)keepButton(q).setAttribute('aria-pressed',String(q===keepView.held));
 uiText(el('keepText'),KEEP_TEXT[keepView.held]??'');
}
function holdKeep(dt,dirs){
 const pad=walkKeyAxes(dirs);if(Math.hypot(pad.x,pad.forward)>.35){closeKeep();return;}
 const o=keepView,box=el('keepCard').getBoundingClientRect(),W=innerWidth,H=innerHeight;
 keepArea=W<H?{u0:.03,u1:.97,v0:.04,v1:Math.max(.3,box.top/H-.02)}:{u0:.02,u1:Math.max(.4,box.left/W-.015),v0:.04,v1:.96};
 const q=keepsakeView.frame(camera,keepArea);o.t=Math.min(1,o.t+dt*(quietWeather?60:1.7));const k=o.t*o.t*(3-2*o.t);
 boardPose.position.copy(q.position);boardPose.up.copy(camera.up);boardPose.matrix.lookAt(q.position,q.target,camera.up);boardPose.quaternion.setFromRotationMatrix(boardPose.matrix);
 camera.position.lerpVectors(o.from,q.position,k);camera.quaternion.slerpQuaternions(o.turn,boardPose.quaternion,k);camera.updateMatrixWorld();farmer.root.visible=false;
}
// Tocar num objeto pega; tocar de novo, ou fora dele, devolve.
function tapKeep(e){
 const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
 if(keepView.held)holdItem(keepView.held);else{const id=keepsakeView.pick(pointer,camera);if(id)holdItem(id);}
}
function keepKey(e){
 const n=KEEP_ITEMS.length,at=KEEP_ITEMS.indexOf(keepView.held);
 if(e.code==='Escape'){if(keepView.held)holdItem(keepView.held);else closeKeep();}
 else if(e.code==='KeyE'||e.code==='Enter'&&e.target?.tagName!=='BUTTON'){if(!e.repeat){if(at===n-1)holdItem(keepView.held);else holdItem(KEEP_ITEMS[at+1]);}}
 else return false;
 e.preventDefault();return true;
}
// Objetos com texto nas ruínas: de perto, surge o botão Ler. Sem aviso, registro nem marcador.
function noteNear(){
 if(!walk||campArrival==='house'||orderView||keepView||servicing||washing)return null;
 if(keepNear())return {keepsake:true,action:'Abrir a caixa'};
 const post=posts?.near(walk.x,walk.z);if(post)return postView.busy(post)?null:{post,action:posts.label(post)+(post.step>1?' a lanterna':' o poste')};
 return boardView?.near(walk.x,walk.z)?{board:true,action:'Ver o mural de encomendas'}:nearBed()&&!sleeping?{bed:true,action:'Dormir até amanhecer'}:shed?.yard(walk.x,walk.z)?{workshop:true,action:'Abrir a oficina'}:env?.villageNote(walk.x,walk.z)||null;
}
function readNote(){
 const note=noteNear();if(!note)return false;
 if(note.board){openBoard();return true;}
 if(note.bed)return startSleep();
 if(note.keepsake){openKeep();return true;}
 if(note.post)return workPost(note.post);
 if(note.workshop){openWorkshop();return true;}
 showPanel(note.title);lines(...note.text);for(const p of panelBody.children)p.className='old-note '+note.id;
 return true;
}
// Partida antiga: o que já estava na área fica, e a ruína daquele ponto não é erguida.
function oldVillageTaken(saveData,x0,x1,z0,z1,vehicles=true){
 const hit=(x,z,p=0)=>x>=x0-p&&x<=x1+p&&z>=z0-p&&z<=z1+p;
 if((saveData.farm?.plots??[]).some(p=>p.x-.5<x1&&p.x+p.width-.5>x0&&p.z-.5<z1&&p.z+p.depth-.5>z0))return true;
 for(const row of saveData.logistics?.nodes??[]){const i=row?.[0];if(Number.isInteger(i)&&i>=0){const p=world.coords(i);if(hit(p.x,p.z,.5))return true;}}
 for(let z=z0;z<=z1;z+=.5)for(let x=x0;x<=x1;x+=.5)if(onAirstrip(saveData.airstrip,x,z)||isSandbox&&(sandboxRoads?.strength(x,z)>.12||Math.abs(earth.height(x,z))>.2||circuitAt(saveData.course,x,z).track))return true;
 if(!vehicles)return false;
 const skip=new Set(['walker','campaign','farm','logistics','earth','demolition','fallenTrees','removedTrees','movedStones','roadsBuilt','roadsRemoved','airstrip','course','lands','oldVillage']);
 const parked=(o,depth)=>!!o&&typeof o==='object'&&depth<5&&(Number.isFinite(o.x)&&Number.isFinite(o.z)&&hit(o.x,o.z,1.3)||Object.entries(o).some(([k,v])=>!skip.has(k)&&parked(v,depth+1)));
 return parked(saveData,0);
}
function inspectAhead(){
 if(isCampaign&&campArrival==='house'){openHouseMural();return;}
 if(readNote())return;
 if(walk&&logistics){camera.getWorldDirection(walkAim);for(const d of [.7,1.4,2.1]){const i=world.idx(Math.round(walk.x+walkAim.x*d),Math.round(walk.z+walkAim.z*d));if(logistics.at(i)){inspectLogistics(i);return;}}}
 if(walk&&inspectHolidayAt(walk.x,walk.z,1.55))return;
 if(verts?.yard(walk.x,walk.z)){
  if(isCampaign&&campaign.state().tractor&&campNear(compactHaul.pose,2.6)){startCompact();return;}
  const nearby=campWalkVehicle();if(nearby){campStart(nearby);return;}
  inspectVerts();return;
 }
 if(isCampaign){
  if(byWell()){campaign.fillWater();save();vehicleQuickNotice('Regador cheio: '+WATER_CAN+' células.');campaignWalkStatus();return;}
  if(campaign.state().combine&&farm.get(starterId)?.stock&&campNear(campaignDockPoint(),1.95)){
   const out=farm.collect(starterId);
   if(out.ok){save();campaignWalkStatus();uiText(el('operationInfo'),out.quantity+' grãos no saco. Leve ao mercado.');}
   return;
  }
  if(campaign.state().combine&&farm.get(starterId)&&campNear(lastManualCombine,2.45)){startDrive(starterId,'harvest');return;}
  if(campNear(campSites.market)){campVisit=null;campaignMarket();return;}
  if(campNear(campSites.shop)){campVisit=null;campaignShop();return;}
  if(campaign.state().tractor&&campNear(compactHaul.pose,2.6)){startCompact();return;}
  const nearby=campWalkVehicle();if(nearby){campStart(nearby);return;}
  const field=farm.at(Math.round(walk.x),Math.round(walk.z));if(field){campaignField(field.id);return;}
  campaignGuide();return;
 }
 if(isSandbox&&marketView?.service(walk.x,walk.z)){showTrial('shop');return;}
 const vehicle=campWalkVehicle();
 if(vehicle){campStart(vehicle);return;}
 camera.getWorldDirection(walkAim);
 for(const d of [1.7,.7,0,2.7,3.5]){
  const x=walk.x+walkAim.x*d,z=walk.z+walkAim.z*d,trialPoint=trialPointAt(x,z,.85);
  if(trialPoint&&Math.hypot(trialPoint.x-walk.x,trialPoint.z-walk.z)<3.6){showTrial(trialPoint.kind);return;}
  const p=farm.at(Math.round(x),Math.round(z));if(p){inspect(p.id);return;}
 }
 uiText(el('operationInfo'),'Chegue perto de um campo e olhe para ele.');
}
function moveFallenLogs(a,b){
 if(!sandboxTrees)return {blocked:false,moved:0};
 const free=(x,z)=>{
  const i=world.idx(Math.round(x),Math.round(z));
  return i>=0&&!world.waterAt(i)&&(isSandbox||world.land[i]==null)&&!world.grid[i]&&!world.publicRoads.buildings[i]&&!farm?.contains(i)&&!baseAgroBlock(i)&&!env.agricultureBlocked(i,x,z)&&!(riverTrial?.depth(x,z)>.15);
 };
 return sandboxTrees.pushLogs(a,b,{enabled:env.treePresent,free});
}
const TREE_FELLERS=new Set(['tractor','compact','medium','q4','boreal','brasa','tracked','backhoe','excavator','bucketwheel','mineHauler','grader','combine','truck','raptor','drive','meca']);
function fellVehicleTrees(kind,from,to){
 if(!isSandbox||!sandboxTrees||!TREE_FELLERS.has(kind)||!from||!to)return;
 const [width,nose,tail]=VEHICLE_BODY[kind];
 const felled=sandboxTrees.hitBody(from,to,{width,nose,tail,margin:.20,enabled:env.treePresent});
 for(const q of felled)env.refreshAgriculture({x:q.i,z:q.j,width:1,depth:1});
}
function heavyDriveWorld(kind){
 if(!isSandbox)return world;
 return Object.assign(Object.create(world),{agroBlockAt:(i,x,z)=>{
  if(i<0)return true;
  if(x===undefined||z===undefined){const p=world.coords(i);x=p.x;z=p.z;}
  return !heavyPointClear(kind,x,z);
 }});
}
function canTractor(x,z,yaw,ignoreDemolition=false,kind='tractor'){
 const self=fabTractor(kind)||kind==='old'?campAux[kind]:null,kits=fabKits();
 // Ao abrir o save, as vagas são testadas antes de o engate existir: aí só conta o corpo do trator.
 const carrying=!!self?.fab&&!!self.tool;
 if(carrying&&!fabSpace(self.fab.hitchPose({x,z,yaw}),self.tool,false,false,self))return false;
 return canTractorOccupy(world,x,z,yaw,(i,a,b)=>{
  if(fabPool?.parkedAt(a,b,.07)||kits.some(k=>k.fab.parkedAt(a,b,.07)||!(k===self&&carrying)&&k.fab.attachedAt(a,b,.07)))return true;
  if(tractorObstacles(i,ignoreDemolition))return true;
  if(!isSandbox||!heavyGround)return !ignoreDemolition&&!!demolition?.blocks(a,b,.16);
  // Only the tracked bulldozer bypasses intact structure checks for its
  // separate demolition handler. All driven machines fell contacted trees.
  if(ignoreDemolition)return heavyGround.blocked(kind,a,b,.16)||sandboxTrees?.fallingBlocks(a,b,.16);
  return !heavyPointClear(kind,a,b,.16);
 },['brasa','boreal','q4'].includes(kind)?kind:fabTractor(kind)&&kind!=='tracked');
}
function fleetTargets(except=null,includeErased=false){
 if(!fleetDamage)return [];
 const targets=[];
 const add=(id,name,pose,root,contains,resistance=1,onBreak=null)=>{
  if(id===except||!includeErased&&fleetDamage.erased(id)||!pose||!root||campAux.meca?.grip?.held?.kind==='vehicle'&&campAux.meca.grip.held.id===id)return;
  targets.push({id,name,pose,root,contains,resistance,onBreak});
 };
 const vehicle=(id,name,p,root,resistance=1,onBreak=null)=>add(id,name,p,root,(x,z)=>
  vehicleCovers(id,p,x,z,.25)||!!(fabTractor(id)&&campAux[id]?.tool&&campAux[id].fab.attachedAt(x,z,.12)),resistance,onBreak);
 const big=tractorDrive?.pose??tractorPose;
 vehicle('tractor',SET7_NAMES.tractor,big,tractor?.root,1.35,()=>pauseHelpers());
 vehicle('compact',SET7_NAMES.compact,compactHaul?.pose,compactMesh?.root,.8);
 const trailer=compactHaul?.trailer;
 add('trailer','Carretinha',trailer,compactMesh?.cart,(x,z)=>trailerOccupies(trailer,x,z,.22),.65,()=>{if(compactHaul.attached)compactHaul.hitch();});
 vehicle('truck',SET7_NAMES.truck,haul?.pose,truckMesh?.root,1.3,()=>haul.pause());
 vehicle('raptor','SET7 Raptor',raptorDrive?.state,raptorMesh?.root,1.15);
 vehicle('plane',SET7_NAMES.plane,planeState?.ground?planeState:null,planeMesh?.root,.65);
 vehicle('combine',SET7_NAMES.combine,helperCombine&&combinePark?combinePark:lastManualCombine,helperCombine?.root??parkedManual?.visual?.root,1.35,()=>pauseHelpers());
 for(const [id,v] of Object.entries(campAux))vehicle(id,v.spec.name,v.pose,v.visual.root,id==='bucketwheel'?12:id==='mineHauler'?9:id==='meca'?2.2:id==='brasa'?2:id==='boreal'?1.7:id==='q4'?1.8:id==='tracked'||id==='excavator'?1.5:1);
 for(const [prefix,rack,model,p] of [['small',compactRack,compactTools,compactHaul?.pose],['big',largeRack,largeTools,big]]){
  if(!rack||!model)continue;
  for(const id of rack.ids){
   const q=rack.getPos(id,p);
   add(prefix+':'+id,IMPLEMENTS[id].name+' · '+(prefix==='small'?'trator pequeno':'trator grande'),q,model.kit[id]?.group,
    (x,z)=>!!q&&implementContains(q,x,z),.6,()=>{rack.raise();if(prefix==='big')pauseHelpers();});
  }
 }
 const loader=tractor?.loaderRoot;
 if(loader&&earth?.stand&&(!earth.mounted||big)){const p=earth.mounted?big:earth.stand;
  add('loader','Pá carregadeira',p,loader,(x,z)=>{const dx=x-p.x,dz=z-p.z,c=Math.cos(p.yaw),n=Math.sin(p.yaw);
   return Math.abs(dx*c-dz*n)<.8&&dx*n+dz*c>.1&&dx*n+dz*c<1.8;},.8);}
 return targets;
}
// Sandbox-only recovery tool. It can pull a separate parked body or a settled log;
// articulated trailers/implements and autonomous machines are deliberately excluded.
function towSource(){
 return aux&&['tracked','q4','boreal','brasa','medium'].includes(aux.id)?{id:aux.id,pose:aux.pose,offset:-VEHICLE_BODY[aux.id][2]-.07}:
  tractorDrive?{id:'tractor',pose:tractorDrive.pose,offset:-1.05}:null;
}
function towClear(x,z,obstacles){
 if(verts?.blocks(x,z,true)||marketView?.blocks(x,z,true)||shed?.blocks(x,z,true))return false;
 const i=world.idx(Math.round(x),Math.round(z));
 if(i<0||x<.25||z<.25||x>world.W-1.25||z>world.H-1.25||env.blocksCamera(x,z)||demolition?.blocks(x,z,.16)||(riverTrial?.depth(x,z)??0)>.6)return false;
 return !obstacles.some(t=>t.contains(x,z));
}
function towVehicleTargets(source){
 const candidates=fleetTargets(source.id).filter(t=>{
  if(fabTractor(t.id)&&campAux[t.id]?.tool)return false;
  if(t.id==='truck')return !haul.active;
  if(t.id==='compact')return !compactHaul.attached&&!compactRack?.attached;
  if(t.id==='tractor')return !earth.mounted&&!largeRack?.attached&&helpers.activeId===null&&!helpers.itineraryRunning;
  return ['bike','utv','tracked','q4','boreal','brasa','medium','grader','excavator'].includes(t.id);
 });
 return candidates.map(t=>{
  const body=VEHICLE_BODY[t.id],front=hitchPoint(t.pose,body[1]),rear=hitchPoint(t.pose,-body[2]),hitch=hitchPoint(source.pose,source.offset);
  const off=Math.hypot(front.x-hitch.x,front.z-hitch.z)<Math.hypot(rear.x-hitch.x,rear.z-hitch.z)?body[1]:-body[2];
  const anchor=()=>hitchPoint(t.pose,off),drag=t.resistance>1.2?.48:.65;
  return {id:t.id,name:t.name,anchor,drag,move(dx,dz,pull){
   const p=t.pose,q={...p,x:p.x+dx,z:p.z+dz,speed:0,steer:0};
   // The towed chassis gradually turns toward the cable; no instant yaw snap.
   const yaw=Math.atan2(pull.x-p.x,pull.z-p.z)+(off<0?Math.PI:0);
   const da=Math.atan2(Math.sin(yaw-p.yaw),Math.cos(yaw-p.yaw));
   const change=Math.hypot(dx,dz)*.24;
   q.yaw=p.yaw+Math.max(-change,Math.min(change,da));
   const obstacles=fleetTargets(t.id);
   const free=(x,z)=>towClear(x,z,obstacles)&&!sandboxTrees.blocks(x,z,.1,env.treePresent);
   // Sweep short substeps across the whole occupied rectangle, not just the center.
   const [w,f,r]=body;
   for(let u=-w;u<=w+.001;u+=w/2)for(let v=-r;v<=f+.001;v+=(f+r)/6){
    const x=q.x+u*Math.cos(q.yaw)+v*Math.sin(q.yaw),z=q.z-u*Math.sin(q.yaw)+v*Math.cos(q.yaw);
    if(!free(x,z)||Math.abs(earth.height(x,z)-earth.height(q.x,q.z))>1.1)return false;
   }
   Object.assign(p,q);
   if(campAux[t.id]){const v=campAux[t.id];v.pose=p;v.controller=null;drawAux(v,0,Math.hypot(dx,dz));}
   else if(t.id==='truck'){haul.tow(p);truckMesh.render(gradeTractor(p,'truck'),Math.hypot(dx,dz),haul.cargo);}
   else if(t.id==='compact'){compactHaul.moved(p);drawCompact(.016,Math.hypot(dx,dz));}
   else if(t.id==='tractor'){tractorPose=p;tractor.render(gradeTractor(p));}
   return true;
  }};
 });
}
function towTargets(source){
 const hitch=hitchPoint(source.pose,source.offset),list=towVehicleTargets(source);
 for(const q of sandboxTrees.query(hitch.x,hitch.z,MAX_TOW_REACH)){
  if(q.age<1.15)continue;
  const far=Math.hypot(q.x+Math.sin(q.yaw)*q.length-hitch.x,q.z+Math.cos(q.yaw)*q.length-hitch.z)<Math.hypot(q.x-hitch.x,q.z-hitch.z);
  const anchor=()=>({x:q.x+(far?Math.sin(q.yaw)*q.length:0),z:q.z+(far?Math.cos(q.yaw)*q.length:0)});
  list.push({id:'log:'+q.id,name:'Tronco caído',anchor,drag:.78,move:(dx,dz)=>{const obstacles=fleetTargets();return sandboxTrees.towLog(q.id,dx,dz,{enabled:env.treePresent,free:(x,z)=>towClear(x,z,obstacles)});}});
 }
 return list.map(t=>({...t,distance:Math.hypot(t.anchor().x-hitch.x,t.anchor().z-hitch.z)}))
  .filter(t=>t.distance<=MAX_TOW_REACH&&towReach(source.pose,t.anchor())).sort((a,b)=>a.distance-b.distance);
}
function syncTowButton(){
 const b=el('towCable');
 if(!b)return;
 uiText(b,towing.cable?'Soltar cabo':'Engatar cabo');
 b.setAttribute('aria-pressed',String(!!towing.cable));
 if(towing.cable&&towBlocked)uiText(el('operationInfo'),'Cabo esticado · carga bloqueada. Solte ou mude de direção.');
}
function releaseTow(){towing.release();towBlocked=false;if(towLine)towLine.visible=false;syncTowButton();}
function openTow(){
 const s=towSource();if(!s)return;
 if(aux?.fab&&(aux.tool||aux.fab.busy)){syncAux('Solte o implemento antes de usar o cabo.');return;}
 if(Math.abs(s.pose.speed??0)>.22){uiText(el('operationInfo'),'Pare o trator para mexer no cabo.');return;}
 if(towing.cable){releaseTow();save();return;}
 if(s.id==='tractor'&&(largeRack?.attached||earth.mounted)){uiText(el('operationInfo'),'Desengate os implementos antes de usar o cabo.');return;}
 if(aux?.down){uiText(el('operationInfo'),fabTractor(aux.id)?'Levante o engate antes de prender o cabo.':'Levante o implemento antes de engatar.');return;}
 showPanel('Cabo de reboque');
 lines('Aproxime a traseira do trator de uma máquina parada ou de um tronco. Engate e acelere devagar. O cabo puxa, nunca empurra.');
 const targets=towTargets(s);
 if(!targets.length)lines('Nenhuma carga ao alcance atrás do trator (até 6 células).');
 for(const t of targets)panelBody.append(button(t.name+' · '+t.distance.toFixed(1)+' células',()=>{
  if(towing.attach(s.pose,t.anchor(),s.offset,t)){towBlocked=false;closePanel();setQuickMenu(false);syncTowButton();drawTowCable();}
 }));
 panelBody.append(button('Voltar',closePanel));
}
function towStep(a,b){
 if(!towing.cable)return true;
 towBlocked=!towing.step(a,b);
 return !towBlocked;
}
function drawTowCable(){
 if(!isSandbox||!towing.cable){if(towLine)towLine.visible=false;return;}
 const s=towSource();if(!s){releaseTow();return;}
 const a=hitchPoint(s.pose,s.offset),b=towing.cable.target.anchor();
 if(!towLine){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(17*3),3));
  towLine=new T.Line(g,new T.LineBasicMaterial({color:0xe6bf50}));towLine.frustumCulled=false;scene.add(towLine);
 }
 const d=Math.hypot(a.x-b.x,a.z-b.z),slack=Math.min(.45,Math.max(0,towing.cable.length-d)*.4);
 const pin=fabTractor(s.id)?aux.visual.towPoint(new T.Vector3()):null;
 if(pin){a.x=pin.x;a.z=pin.z;}
 const y0=pin?.y??earth.height(a.x,a.z)+.38,y1=earth.height(b.x,b.z)+(towing.cable.target.id.startsWith('log:')?.14:.32);
 const attr=towLine.geometry.attributes.position;
 for(let i=0;i<=16;i++){const t=i/16,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;
  attr.setXYZ(i,x,Math.max(earth.height(x,z)+.06,y0+(y1-y0)*t-4*t*(1-t)*slack),z);}
 attr.needsUpdate=true;towLine.material.color.setHex(towBlocked?0xee653e:0xe6bf50);towLine.visible=true;
}
function syncFleetDamage(){
 if(!fleetDamage)return;
 for(const t of fleetTargets(null,true))fleetDamage.visual(t.id,t.root);
 // While airborne the plane is no longer a collision target, but retains its visual.
 if(planeMesh)fleetDamage.visual('plane',planeMesh.root);
}
function fleetGuard(id){
 if(!fleetDamage?.broken(id))return false;
 announce('Máquina destruída. Abra Veículos → Reparar máquinas e implementos.');
 if(panel.open)lines('Máquina destruída. Repare no menu Veículos.');
 return true;
}
function repairFleet(){
 const targets=fleetTargets(null,true);
 const damaged=fleetDamage.snapshot().map(([id])=>({id,name:targets.find(t=>t.id===id)?.name??SET7_NAMES[id]??id}));
 showPanel('Reparar máquinas e implementos');
 lines('No Sandbox, reparos são gratuitos. O terreno modificado e as cargas não são reiniciados.');
 for(const t of damaged){
  panelBody.append(button('Reparar '+t.name,()=>{fleetDamage.repair(t.id);syncFleetDamage();save();repairFleet();}));
 }
 if(!damaged.length)lines('Todas as máquinas disponíveis estão em condições de uso.');
 panelBody.append(button('Voltar aos veículos',showVehicles));
}

// Keep momentum separate from parked controller state. Only moving objects tick.
const coasting=new Map();
const FAB_KG={plow:520,oldPlow:260,oldSeed:380,oldHarvest:620};
function impactBodies(source){
 const out=[];
 const trailer=compactHaul?.trailer;
 if(trailer&&!compactHaul.attached&&compactMesh?.cart?.visible&&!fleetDamage?.erased('trailer'))
  out.push({id:'trailer',host:'compact',pose:trailer,mass:kg.trailer,contains:(x,z)=>trailerOccupies(trailer,x,z,.06),
   move:q=>{Object.assign(trailer,q);drawCompact(.016);return true;}});
 for(const {id,pose,boardable,repairable} of walkingVehicles()){
  const spare=id.includes('#')?spares.get(id.replace('trailer#','')):null;
  if(spare){
   if(!kg[kindOf(id)])continue;
   // Com implemento ou carretinha no engate, a unidade parada não escorrega.
   out.push({id,pose,mass:kg[kindOf(id)],fixed:spare.kind==='compact'||!!(spare.state.tool||spare.state.rack),contains:(x,z)=>vehicleCovers(id,pose,x,z,.08),move:q=>spares.move(spare,q)});continue;
  }
  if(id===source||!kg[id]||pose.airborne||campAux.meca?.grip?.held?.id===id)continue;
  const coupled=id==='compact'&&(compactHaul.attached||compactRack?.attached)||id==='tractor'&&(earth.mounted||largeRack?.attached)||campAux[id]?.tool;
  out.push({id,pose,mass:kg[id],fixed:coupled||!(boardable||repairable)||id==='bucketwheel'||id==='meca',
   contains:(x,z)=>vehicleCovers(id,pose,x,z,.08),move:q=>moveParkedVehicle(id,q)});
 }
 for(const [prefix,rack,model,host] of [['small',compactRack,compactTools,'compact'],['big',largeRack,largeTools,'tractor']]){
  if(!rack||!model?.root.visible)continue;
  for(const key of rack.ids){
   const pose=rack.getPos(key),id=prefix+':'+key;
   if(!pose||key===rack.attached||fleetDamage?.erased(id))continue;
   out.push({id,pose,host,mass:(prefix==='small'?110:360)*(key==='seed'?1.8:1),
    contains:(x,z)=>implementContains(pose,x,z),move:q=>{Object.assign(pose,q);model.render(rack,vehiclePose(host),.016);return true;}});
  }
 }
 for(const item of fabPool?.items??[]){
  const pose=item.parked;if(!pose)continue;
  out.push({id:'imp:'+item.uid,host:'pool',fab:item.id,pose,mass:FAB_KG[item.id]??1100,
   contains:(x,z)=>fabCovers(pose,x,z,.10,item.id),move:q=>{fabPool.park(item,{x:q.x,z:q.z,yaw:q.yaw});return true;}});
 }
 for(const v of fabKits())if(v.fab.pool!==fabPool)for(const item of v.fab.items){
  const pose=item.parked;if(!pose)continue;
  out.push({id:v.id+':'+item.id,host:v.id,fab:item.id,pose,mass:FAB_KG[item.id]??1100,
   contains:(x,z)=>fabCovers(pose,x,z,.10,item.id),move:q=>{v.fab.shiftParked(item,q);return true;}});
 }
 return out;
}
function slideBody(t,dx,dz,others,depth=0){
 const q={x:t.pose.x+dx,z:t.pose.z+dz,yaw:t.pose.yaw};
 const h=earth.height(t.pose.x,t.pose.z),pile=new Set();
 const free=(x,z)=>{
  // Um ponto que já estava encostado não prende o corpo no lugar.
  if(!canWalk(x,z)&&!(t.host&&!canWalk(x-dx,z-dz)))return false;
  // Implemento é arrastado por valas e montes rasos; veículo estacionado, não.
  const rise=earth.height(x,z)-h;if(rise>=(t.host?.6:.32)||rise<=(t.host?-1:-.32))return false;
  for(const o of others){
   if(o.id===t.id||pile.has(o)||Math.abs(o.pose.x-x)>=9||Math.abs(o.pose.z-z)>=9||!o.contains(x,z)||o.contains(x-dx,z-dz))continue;
   if(!t.host||!o.host||depth>2)return false;
   pile.add(o);
  }
  return true;
 };
 if(!free(q.x,q.z))return false;
 if(t.fab&&fabFootprint(q,(x,z)=>!free(x,z),t.fab))return false;
 const [w,n,r]=bodyOf(t.id)??[.5,0,1.16],s=Math.sin(q.yaw),c=Math.cos(q.yaw);
 for(const u of [-w,0,w])for(const v of [-r,0,n])if(!free(q.x+c*u+s*v,q.z-s*u+c*v))return false;
 // Implementos encostados andam juntos.
 for(const o of pile)if(!slideBody(o,dx,dz,others,depth+1))return false;
 return t.move(q);
}
// Contorno do veículo e do que ele leva no engate, sempre na mesma ordem de pontos.
function ramOutline(kind,p){
 const out=[];
 const box=(q,w,n,r)=>{
  if(!q)return;
  const s=Math.sin(q.yaw),c=Math.cos(q.yaw),nx=Math.ceil(2*w/.2),nz=Math.ceil((n+r)/.2);
  const add=(u,v)=>out.push([q.x+c*u+s*v,q.z-s*u+c*v]);
  for(let i=0;i<=nx;i++){const u=-w+2*w*i/nx;add(u,n);add(u,-r);}
  for(let i=1;i<nz;i++){const v=-r+(n+r)*i/nz;add(-w,v);add(w,v);}
 };
 const [w,n,r]=VEHICLE_BODY[kind];
 box(p,w,kind==='tractor'&&earth.mounted?1.6:n,r);
 const rack=kind==='compact'?compactRack:kind==='tractor'?largeRack:null;
 if(rack?.attached)box(rack.pinFor(p),.48,-.27,1.16);
 if(kind==='compact'&&compactHaul.attached)box(trailerAfterMove(p,compactHaul.trailer),.63,.98,.98);
 const v=campAux[kind];
 if(v?.fab&&v.tool)fabFootprint(v.fab.hitchPose(p),(x,z)=>{out.push([x,z]);return false;},v.tool);
 return out;
}
const looseCentre=t=>{const d=t.fab?.8:t.id==='trailer'?0:.71;return {x:t.pose.x-Math.sin(t.pose.yaw)*d,z:t.pose.z-Math.cos(t.pose.yaw)*d};};
const depth=(t,x,z,nx,nz)=>{let d=0;while(d<2.4&&t.contains(x+nx*d,z+nz*d))d+=.08;return d;};
// Empurra implementos e carretinha soltos. Só responde não quando o implemento está preso contra algo firme.
function ramLoose(kind,a,b,all){
 docking=null;
 const near=all.filter(t=>t.host&&Math.abs(t.pose.x-b.x)<11&&Math.abs(t.pose.z-b.z)<11&&Math.abs(earth.height(b.x,b.z)-earth.height(t.pose.x,t.pose.z))<=1.1);
 if(!near.length)return true;
 const carrying=kind==='compact'?compactRack?.attached||compactHaul.attached:kind==='tractor'?largeRack?.attached:campAux[kind]?.tool;
 const s=Math.sin(b.yaw),c=Math.cos(b.yaw),from=ramOutline(kind,a),to=ramOutline(kind,b);
 for(const t of near){
  const x=t.pose.x-a.x,z=t.pose.z-a.z;
  if(!carrying&&(t.host===kind||t.host==='pool'&&fabTractor(kind))&&a.speed<0&&a.speed>-2.7&&Math.abs(x*c-z*s)<.42&&Math.cos(t.pose.yaw-b.yaw)>.90){docking=t.id;continue;}
  const mid=looseCentre(t);let dx=0,dz=0,hits=0;
  to.forEach(([px,pz],i)=>{
   if(!t.contains(px,pz))return;
   const mx=px-from[i][0],mz=pz-from[i][1],m=Math.hypot(mx,mz);
   // Ponto que está mais perto de sair do que de entrar já passou: deixa sair.
   if(m<1e-7||t.contains(from[i][0],from[i][1])&&depth(t,px,pz,mx/m,mz/m)<depth(t,px,pz,-mx/m,-mz/m))return;
   dx+=mx;dz+=mz;hits++;
  });
  if(!hits)continue;
  dx/=hits;dz/=hits;const d=Math.hypot(dx,dz);if(d<1e-7)continue;
  // Fora do centro, o implemento também escorrega para o lado e abre caminho.
  const nx=dx/d,nz=dz/d,off=(mid.x-b.x)*nz-(mid.z-b.z)*nx,aside=Math.max(-.6,Math.min(.6,off));
  const speed=Math.abs(a.speed),m=coasting.get(t.id),along=m?m.speed*(m.nx*nx+m.nz*nz):0;
  const v=impulse(kg[kind],t.mass,speed,along),sx=nx+nz*aside,sz=nz-nx*aside;let way=null;
  // Barrado de frente, procura sair pelos lados.
  for(const turn of off<0?[0,-.7,.7,-1.3,1.3]:[0,.7,-.7,1.3,-1.3]){
   const cs=Math.cos(turn),sn=Math.sin(turn),wx=sx*cs+sz*sn,wz=sz*cs-sx*sn;
   if(slideBody(t,wx*d,wz*d,all)){way=[wx,wz];break;}
  }
  if(!way)return false;
  // O peso tira velocidade, mas a tração mantém o empurrão: devagar com carga pesada, nunca parado.
  const pace=Math.max(v.driver,Math.min(speed,1.6*kg[kind]/(kg[kind]+1.5*t.mass)));
  a.speed=Math.sign(a.speed)*pace;
  const k=Math.hypot(...way),pose=impactPose(t);
  coasting.set(t.id,{nx:way[0]/k,nz:way[1]/k,speed:Math.max(v.body,pace),x:pose.x,z:pose.z});
 }
 return true;
}
function impactPose(t){return impactBodies(null).find(o=>o.id===t.id)?.pose??t.pose;}
function coastTick(dt){
 if(!coasting.size)return;
 const all=impactBodies(null);
 for(const [id,m] of coasting){
  const t=all.find(o=>o.id===id);
  if(!t||t.fixed||mode===id||aux?.id===id||Math.hypot(t.pose.x-m.x,t.pose.z-m.z)>.01){coasting.delete(id);continue;}
  const step=glide(m.speed,t.host?5.8:2.9,Math.min(dt,.1));
  m.speed=step.speed;
  let left=step.distance;
  while(left>1e-6){
   const d=Math.min(.09,left),dx=m.nx*d,dz=m.nz*d;
   if(!slideBody(t,dx,dz,all)){m.speed=0;break;}
   m.x+=dx;m.z+=dz;t.pose=vehiclePose(id)??t.pose;left-=d;
  }
  if(m.speed<.06)coasting.delete(id);
 }
}
function massContact(kind,a,b){
 const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);
 if(d<1e-7)return true;
 const nx=dx/d,nz=dz/d,[w,n,r]=VEHICLE_BODY[kind],s=Math.sin(b.yaw),c=Math.cos(b.yaw);
 const all=impactBodies(kind);
 if(!ramLoose(kind,a,b,all))return false;
 for(const t of all){
  if(t.host)continue;
  const x=t.pose.x-a.x,z=t.pose.z-a.z;
  if(Math.abs(x)>11||Math.abs(z)>11||x*nx+z*nz<=0||Math.abs(earth.height(b.x,b.z)-earth.height(t.pose.x,t.pose.z))>1.1)continue;
  let hit=false;
  for(const u of [-w,-w*.5,0,w*.5,w]){
   const f=a.speed<0?-r:n;
   if(t.contains(b.x+c*u+s*f,b.z-s*u+c*f)){hit=true;break;}
  }
  if(!hit)continue;
  const m=coasting.get(t.id),along=m?m.speed*(m.nx*nx+m.nz*nz):0;
  const v=impulse(kg[kind],t.mass,Math.abs(a.speed),along);
  const ratio=Math.min(1,v.body/Math.max(.00001,Math.abs(a.speed)));
  if(t.fixed||ratio<=0||!slideBody(t,dx*ratio,dz*ratio,all))return false;
  const speed=Math.abs(a.speed);
  a.speed=Math.sign(a.speed)*v.driver;
  coasting.set(t.id,{nx,nz,speed:v.body,x:a.x+x+dx*ratio,z:a.z+z+dz*ratio});
  if(fleetDamage&&speed-along>1.4){
   const result=fleetDamage.impact(a,t.pose,Math.min(4,(speed-along)*kg[kind]/(kg[kind]+t.mass)),[{...t,resistance:Math.max(.65,t.mass/6000)}]);
   if(result.changed.length)syncFleetDamage();
  }
 }
 return true;
}
function weightedDrive(kind,pose,clear,options){
 return createTractorDrive(pose,(x,z,yaw)=>{ramming=true;try{return clear(x,z,yaw);}finally{ramming=false;}},{...options,contact:(a,b)=>massContact(kind,a,b)});
}

function fleetImpact(a,b,speed,kind='tracked'){
 if(!fleetDamage)return true;
 const length=kind==='boreal'?(speed>=0?BOREAL.nose:1.04):kind==='brasa'?(speed>=0?3.25:1.3):kind==='q4'?(speed>=0?1.72:1.5):kind==='grader'?2.55:kind==='excavator'?1.5:1.04;
 const wide=kind==='excavator'||kind==='grader'?1:kind==='boreal'?BOREAL.track:kind==='tracked'?.65:kind==='brasa'?1.04:kind==='q4'?.92:.6;
 const f=(speed>=0?1:-1)*length,force=Math.abs(speed)*1.6+.55;
 const docking=kind==='tractor'&&!earth.mounted&&earth.stand&&Math.abs(speed)<.46&&
  hitchMatch(b,earth.stand).angle<.12&&hitchMatch(b,earth.stand).distance<1.6&&
  (b.x-earth.stand.x)*Math.sin(earth.stand.yaw)+(b.z-earth.stand.z)*Math.cos(earth.stand.yaw)<.12;
 if(!earth.stand||kind==='tractor'&&(earth.mounted||docking))return true;
 const targets=fleetTargets(kind).filter(t=>t.id==='loader');
 let blocked=false,changed=false,destroyed=false;
 for(const side of [-wide,0,wide]){
  const point=p=>({x:p.x+side*Math.cos(p.yaw)+f*Math.sin(p.yaw),z:p.z-side*Math.sin(p.yaw)+f*Math.cos(p.yaw)});
  const p=point(a),q=point(b);

  const local=targets.filter(t=>Math.abs(earth.height(t.pose.x,t.pose.z)-earth.height(q.x,q.z))<1.1);
  const r=fleetDamage.impact(p,q,force,local);blocked||=r.blocked;
  if(r.changed.length)changed=true;
  if(r.destroyed.length){destroyed=true;uiText(el('operationInfo'),'Máquina destruída · reparo disponível no menu Veículos.');}
 }
 if(changed)syncFleetDamage();if(destroyed)save();
 return !blocked;
}
function trackedImpact(a,b,speed){
 if(!demolition)return true;
 if(!fleetImpact(a,b,speed))return false;
 const forward=speed>=0?1.04:-1.02,force=Math.abs(speed)*1.6+.55;
 let blocked=false;
 for(const side of [-.60,0,.60]){
  const point=p=>({x:p.x+side*Math.cos(p.yaw)+forward*Math.sin(p.yaw),z:p.z-side*Math.sin(p.yaw)+forward*Math.cos(p.yaw)});
  const result=demolition.hit(point(a),point(b),force,.34,{climbLimit:HEAVY_GROUND.tracked.limit});
  blocked||=result.blocked;
  for(const id of result.destroyed){
   const o=demolition.objects.get(id),q=o.bounds;
   env.refreshAgriculture({x:q.x0-2,z:q.z0-2,width:q.x1-q.x0+4,depth:q.z1-q.z0+4});
   syncAux('Estrutura demolida · entulho no solo');
   save();
  }
 }
 return !blocked;
}
function tractorObstacles(i,ignoreDemolition=false){
 if(baseAgroBlock(i)&&!(ignoreDemolition&&world.agroSolids.has(i)&&demolition?.blocks(world.coords(i).x,world.coords(i).z,.4,{rubble:false})))return true;
 if(!riverTrial||i<0)return false;const {x,z}=world.coords(i);return riverTrial.depth(x,z)>.43;
}
function gradeTractor(p,kind='tractor'){
 if(!earth||!p)return p;
 const a=Math.sin(p.yaw),b=Math.cos(p.yaw),h=earth.height;
 const at=(x,z)=>h(p.x+x*b+z*a,p.z-x*a+z*b);
 if(kind==='bicycle'){
  // Pneu fino: apoia na superfície desenhada, e não no terreno por baixo dela.
  const wheel=u=>{const x=p.x+u*a,z=p.z+u*b;return h(x,z)+wheelLift(x,z);},front=wheel(BICYCLE.axle),rear=wheel(-BICYCLE.axle);
  return {...p,ground:(front+rear)/2,pitch:-Math.atan2(front-rear,2*BICYCLE.axle),roll:0};
 }
 if(kind==='old'){
  const k=OLD_SCALE,contacts=[at(-.39*k,.84*k),at(.39*k,.84*k),at(-.447*k,-.59*k),at(.447*k,-.59*k)];
  return {...p,contacts,ground:contacts.reduce((a,b)=>a+b,0)/4,pitch:0,roll:0};
 }
 if(kind==='q4'||kind==='boreal'||kind==='brasa'){
  const contacts=HEAVY_GROUND[kind].wheels.map(({u,v})=>at(u,v));
  const base={...p,contacts,ground:at(0,0)};
  return heavyGround?.support(kind,p,base)??base;
 }
 if(kind==='medium'){
  const contacts=[at(-.605,.591),at(.605,.591),at(-.534,-.591),at(.534,-.591)];
  const base={...p,contacts,ground:contacts.reduce((a,b)=>a+b,0)/4,pitch:0,roll:0};
  return heavyGround?.support(kind,p,base)??base;
 }
 if(kind==='combine'){
  const contacts=HEAVY_GROUND.combine.wheels.map(({u,v,r})=>
   Math.max(at(u,v),at(u,v-r*.58)-r*.185,at(u,v+r*.58)-r*.185));
  const base=combinePlane({...p,contacts});
  return heavyGround?.support(kind,p,base)??base;
 }
 const fl=at(-.5,.64),fr=at(.5,.64),rl=at(-.5,-.60),rr=at(.5,-.60);
 const base={...p,ground:(fl+fr+rl+rr)*.25,
  pitch:-Math.atan2((fl+fr-rl-rr)*.5,1.24),roll:Math.atan2((fr+rr-fl-rl)*.5,1),
  cutGround:at(0,1.74)};
 return heavyGround?.support(kind,p,base)??base;
}
function tractorState(){
 if(aux)return aux.controller.pose;
 if(isRaptor())return raptorDrive.state;
 if(isTruck())return haul.pose;
 if(isCompact())return compactHaul.pose;
 if(isCombine())return drive.d;
 return tractorDrive?.pose??(isFieldTractor()?{x:drive.d.x,z:drive.d.z,yaw:drive.d.yaw,steer:drive.d.steer,tool:drive.tool,down:drive.d.down}:tractorPose);
}
function applyVehicleSight(eye,target){
 env.setVehicleSight(eye,target);
 for(const {branch,cells} of woodGroups){
  if(!eye){branch.visible=true;continue;}
  const dx=target.x-eye.x,dz=target.z-eye.z,dy=target.y-eye.y,n=dx*dx+dz*dz;
  branch.visible=!cells.some(c=>{
   const x=c.x-eye.x,z=c.z-eye.z;
   const t=n<.001?0:Math.min(1,Math.max(0,(x*dx+z*dz)/n));
   return eye.y+dy*t<5.35&&(x-t*dx)**2+(z-t*dz)**2<1.42**2;
  });
 }
}
// Tall machines in the shared yard can sit directly between the lens and
// the hitch. Hide only for this draw, keeping physics and saves unchanged.
function renderMediumView(){
 const p=aux.pose,dx=camera.position.x-p.x,dz=camera.position.z-p.z;
 const len=Math.max(.01,dx*dx+dz*dz),hidden=[];
 for(const id of ['meca','excavator','backhoe','grader']){
  const v=campAux[id],root=v?.visual.root;
  if(!root?.visible)continue;
  const x=v.pose.x-p.x,z=v.pose.z-p.z,t=(x*dx+z*dz)/len;
  if(t<=0||t>1.3)continue;
  const h=id==='meca'?5.5:3.5;
  if(root.position.y+h<aux.visual.root.position.y+(camera.position.y-aux.visual.root.position.y)*t)continue;
  if(Math.hypot(x-t*dx,z-t*dz)<VEHICLE_BODY[id][0]+.9){root.visible=false;hidden.push(root);}
 }
 try{graphics.render(scene,camera);}finally{for(const root of hidden)root.visible=true;}
}
function applyTractorCamera(dt,instant=false){
 if(!tractorCam)return;
 const p=tractorState(),yaw=p.yaw+tractorCam.look+(['excavator','bucketwheel'].includes(aux?.id)?aux.arm.swing:0);
 const stunt=isRaptor()&&(p.loopAngle!=null||p.airRotation||p.rigid?.deckContacts);
 if(p.rigid){
  const prev=tractorCam.followYaw??p.yaw;
  const a=Math.atan2(Math.sin(p.yaw-prev),Math.cos(p.yaw-prev));
  tractorCam.followYaw=instant?p.yaw:prev+Math.max(-dt*2.8,Math.min(dt*2.8,a));
 }
 const grading=aux?.id==='grader',meca=aux?.id==='meca';
 const backhoeing=aux?.id==='backhoe',backRear=backhoeing&&aux.station==='rear';
 const excavating=aux?.id==='excavator'||aux?.id==='bucketwheel',wheelMining=aux?.id==='bucketwheel',mineHauling=aux?.id==='mineHauler';
 const grad=isRaptor()?0:(p.bikePhysics||mode==='utv')?p.bodyY:meca?aux.controller.frame().bodyY:grading||excavating||backhoeing||mineHauling?aux.visual.root.position.y:(earth?.height(p.x,p.z)??0);
 const twoWheels=mode==='bike'||mode==='bicycle';
 const first=tractorCam.first,followYaw=(p.rigid?tractorCam.followYaw:p.yaw)+tractorCam.orbit+(excavating?aux.arm.swing:backRear?Math.PI:0),combine=isCombine();
 const model=aux?.visual??(isRaptor()?raptorMesh:isTruck()?truckMesh:isCompact()?compactMesh:combine?drive.visual:tractor);
 const portrait=camera.aspect<.93,raptorView=isRaptor()?raptorCameraSpeed(stunt?0:p.speed,portrait,first):null;
 const fov=raptorView?.fov??(first?(aux?.id==='boreal'?(portrait?86:74):meca?(portrait?85:68):(portrait?72:62)):(portrait?53:47));
 const lens=isRaptor()&&!instant?camera.fov+(fov-camera.fov)*Math.min(1,dt*7):fov;
 if(Math.abs(camera.fov-lens)>.01){camera.fov=lens;camera.updateProjectionMatrix();}
 model.setInterior(first);camera.up.copy(worldUp);if(meca)el('mecaVisor').hidden=!first;
 if(first){
  model.eye(eyes,backRear,portrait);camera.position.copy(eyes);
  front.set(Math.sin(yaw)*Math.cos(tractorCam.pitch),Math.sin(tractorCam.pitch),Math.cos(yaw)*Math.cos(tractorCam.pitch));
  if(meca||stunt||p.rigid||p.bikePhysics||grading||excavating||backhoeing||fabTractor(aux?.id)||combine){front.set(Math.sin(tractorCam.look+(backRear?Math.PI:0))*Math.cos(tractorCam.pitch),Math.sin(tractorCam.pitch),Math.cos(tractorCam.look+(backRear?Math.PI:0))*Math.cos(tractorCam.pitch)).applyQuaternion(meca?model.body.getWorldQuaternion(cameraVehicleQ):excavating?model.upper.getWorldQuaternion(cameraVehicleQ):model.root.quaternion);
   camera.up.applyQuaternion(meca||excavating?cameraVehicleQ:model.root.quaternion);}
  camera.lookAt(cameraTarget.copy(eyes).add(front));applyVehicleSight(null,null);
 }else{
  offset.set(meca?2.05:backhoeing?1.65:excavating?1.84:grading?1.55:combine?1.25:twoWheels?.53:.85,meca?(portrait?6.0:5.1):backhoeing?(portrait?3.65:2.95):excavating?(portrait?3.8:3.05):grading?(portrait?3.55:2.85):combine?(portrait?3.4:3.0):isRaptor()?(portrait?3.55:2.72):isTruck()?(portrait?2.92:2.38):twoWheels?(portrait?2.18:1.69):(portrait?2.56:2.04),meca?(portrait?-10.8:-8.8):backhoeing?(portrait?-8.2:-6.1):excavating?(portrait?-7.95:-5.65):grading?(portrait?-7.6:-5.95):combine?(portrait?-6.55:-5.05):isRaptor()?(portrait?-6.9:-5.66)+raptorView.followTightening:isTruck()?(portrait?-5.65:-4.24):mode==='bike'?(portrait?-4.36:-3.18):(portrait?-5.14:-3.52));
  if(mineHauling)offset.set(portrait?8.5:7.8,portrait?10.8:9.4,portrait?-17:-14);
  if(wheelMining)offset.set(portrait?18:16,portrait?24:20,portrait?-35:-27);
  if(mode==='utv')offset.multiplyScalar(.8);else if(twoWheels)offset.multiplyScalar(.74);else if(isRaptor())offset.multiplyScalar(.8);
  // Include the outer depth wheels when orbiting behind the FABSE7.
  const wideHitch=fabTractor(aux?.id);
  if(wideHitch){
   offset.set(.88,portrait?3.95:2.9,portrait?-7.8:-5.35);
   if(aux.id==='brasa')offset.multiplyScalar(1.62);else if(aux.id==='q4')offset.multiplyScalar(1.4);
   if(aux.id==='boreal')offset.set(1.15,portrait?4.6:3.25,portrait?-8.9:-5.65);
   if(tractorCam.showBoreal)offset.set(0,portrait?3.2:1.88,portrait?-8.86:-4.98);
   if(aux.tool==='seed')offset.multiplyScalar(1.12);
   if(aux.tool==='fertilizer')offset.multiplyScalar(1.57);
  }
  if(tractorCam.elevation){
   const horizontal=Math.hypot(offset.x,offset.z),radius=offset.length();
   const elevation=Math.max(.10,Math.min(1.22,Math.atan2(offset.y,horizontal)+tractorCam.elevation));
   const scale=radius*Math.cos(elevation)/Math.max(.001,horizontal);
   offset.x*=scale;offset.z*=scale;offset.y=radius*Math.sin(elevation);
  }
  offset.applyAxisAngle(worldUp,followYaw);
  eyes.set(p.x,.31+grad+(isRaptor()?(p.loopY+p.bodyY)*.79:0),p.z).add(offset);
  if(!canWalk(eyes.x,eyes.z))eyes.y+=.8;
  camera.position.lerp(eyes,instant?1:Math.min(1,dt*7));
  const focus=tractorCam.showBoreal?BOREAL.center:backRear?-1:wideHitch?(aux.tool==='fertilizer'?-.98:aux.id==='boreal'?.24:aux.id==='brasa'?.55:-.27):.28;
  cameraTarget.set(p.x+Math.sin(p.yaw)*focus,aux?.id==='boreal'?1.02+grad:meca?2.38+grad:isRaptor()?.62+p.bodyY+p.loopY:twoWheels?.52+grad:.68+grad,p.z+Math.cos(p.yaw)*focus);if(mineHauling)cameraTarget.set(p.x,grad+3.25,p.z);if(wheelMining){const q=wheelWorld(wheelSupport(p),aux.arm,{x:0,y:6.6,z:5.5});cameraTarget.set(q.x,q.y,q.z);}camera.lookAt(cameraTarget);
  const clearSight=wideHitch||combine||isTruck()||isCompact()||isRaptor();
  applyVehicleSight(clearSight?camera.position:null,clearSight?cameraTarget:null);
 }
}
function beginTractorView(){
 tractorCam={first:false,look:0,pitch:aux?.id==='boreal'?-.295:aux?.id==='q4'?-.30:aux?.id==='brasa'?-.17:aux?.id==='bucketwheel'?-.16:aux?.id==='meca'?-.19:-.37,orbit:0,elevation:0};
 uiText(tractorCamera,'Câmera: 3ª pessoa');tractorCamera.hidden=false;tractorCamera.setAttribute('aria-pressed','false');
 applyTractorCamera(.016,true);
}
function toggleTractorCamera(){
 if(!hasVehicleView()||!tractorCam)return;
 tractorCam.first=!tractorCam.first;
 tractorCamera.setAttribute('aria-pressed',String(tractorCam.first));
 uiText(tractorCamera,tractorCam.first?'Câmera: 1ª pessoa':'Câmera: 3ª pessoa');
 applyTractorCamera(.016,true);
}
function toolYardNote(yard,pose){
 if(!yard||!pose)return '';
 const dx=yard.x-pose.x,dz=yard.z-pose.z,d=Math.hypot(dx,dz);
 if(d<4.5)return 'Pátio à vista. Dê ré até o engate.';
 const a=pose.yaw-Math.atan2(dx,dz),dir=Math.cos(a)>.65?'à frente':Math.sin(a)>.28?'à direita':Math.sin(a)<-.28?'à esquerda':'atrás';
 return 'Pátio a '+Math.round(d)+' células '+dir+'.';
}
function toolLabel(rack,pose){
 const s=rack.status(pose,false);
 return s.id?(s.detach?'Desengatar ':'Engatar ')+IMPLEMENTS[s.id].name:'Engate do implemento';
}
function largeSay(text){largeNotice=2.5;uiText(el('operationInfo'),text);}
const compactAutoHitch=createAutoHitch(),largeAutoHitch=createAutoHitch(),loaderAutoHitch=createAutoHitch();
function updateLargeAutoHitches(p,enabled=true,rearOnly=false){
 if(!largeRack||!earth||!p)return;
 const rear=rearCandidates(largeRack,p,!largeRack.attached&&!towing.cable&&!fleetDamage?.broken('tractor'),id=>{
  const r=largeRack.hitch(p,false);if(!r.ok)return false;
  largeTools.render(largeRack,p);largeSay(r.reason);save();return largeRack.attached===id;
 });
 largeAutoHitch.update(rear,p.speed??0,enabled&&!saveLocked,p);
 if(rearOnly)return;
 const stand=earth.stand;
 // The parked loader model shares the tractor's origin at the marked stand.
 loaderAutoHitch.update([{id:'loader',pin:p,socket:stand,
  ready:!!stand&&!earth.mounted&&!towing.cable&&!fleetDamage?.broken('loader')&&!fleetDamage?.broken('tractor'),
  attach:()=>{const r=earth.hitch(p);if(!r.ok)return false;tractor.setLoader(earth.mounted,stand);loaderTouch.reset();largeSay(r.message);save();return earth.mounted;}
 }],p.speed??0,enabled&&!saveLocked);
}
function updateCompactAutoHitch(p,enabled=true){
 if(!compactRack||!compactHaul||!p)return;
 const t=compactHaul.trailer,ready=!compactRack.attached&&!compactHaul.attached&&!fleetDamage?.broken('compact')&&compactTipTime<=0;
 const rear=rearCandidates(compactRack,p,ready,id=>{
  const r=compactRack.hitch(p,false);if(!r.ok)return false;compactWorkNote='';smallMessage(r.reason);save();return compactRack.attached===id;
 });
 if(t)rear.push({id:'trailer',pin:compactRack.pinFor(p),socket:{x:t.x+Math.sin(t.yaw)*1.02,z:t.z+Math.cos(t.yaw)*1.02,yaw:t.yaw},
  ready:ready&&!fleetDamage?.broken('trailer'),attach:()=>{const r=compactHaul.hitch();if(!r.ok)return false;compactWorkNote='';smallMessage(r.reason);save();return compactHaul.attached;}});
 compactAutoHitch.update(rear,p.speed??0,enabled&&!saveLocked,p);
}
function applyLargeHitch(){
 if(towing.cable){largeSay('Solte o cabo antes de engatar um implemento.');return;}
 if(!tractorDrive)return;
 const detached=largeRack.attached,r=largeRack.hitch(tractorDrive.pose,false);
 if(r.ok){if(detached)largeAutoHitch.hold(detached);largeTools.render(largeRack,tractorDrive.pose);save();}
 largeSay(r.reason);syncLargeHud();
}
function applyLargeWork(){
 if(towing.cable){largeSay('Solte o cabo antes de baixar o implemento.');return;}
 if(!tractorDrive)return;
 const r=largeRack.toggle(tractorDrive.pose);largeSay(r.reason);syncLargeHud();
}
function showToolsYard(yard){
 if(!yard)return;
 if(mode!=='map'){const p=isCompact()?compactHaul.pose:tractorDrive?.pose;const message=toolYardNote(yard,p);if(isCompact())smallMessage(message);else if(tractorDrive)largeSay(message);return;}
 closePanel();setMark(false);viewAt(yard.x,yard.z,8);
 announce('Alinhe os pinos e dê ré. O engate é automático.');
}
function syncLargeHud(mud='',work=''){
 if(!tractorDrive)return;
 const p=tractorDrive.pose,s=largeRack.status(p,false);
 uiText(largeHitch,toolLabel(largeRack,p));
 largeHitch.disabled=!s.ok;largeHitch.title=s.reason;
 largeWork.hidden=!largeRack.attached;largeWork.disabled=Math.abs(p.speed)>.24;
 if(largeRack.attached)uiText(largeWork,(largeRack.lowered?'Levantar ':'Baixar ')+IMPLEMENTS[largeRack.attached].name);
 if(largeNotice<=0)uiText(el('operationInfo'),mud||work||(largeRack.attached?
  IMPLEMENTS[largeRack.attached].name+(largeRack.lowered?' baixado · avance no campo.':' engatado · baixe no campo.') :s.id?s.reason||'Pare junto ao engate.':toolYardNote(largeYard,p)));
}
function syncEarthHud(){
 if(!tractorDrive)return;
 const s=earth.stand,p=tractorDrive.pose;
 loaderHitch.hidden=!s||Math.hypot(s.x-p.x,s.z-p.z)>5;
 loaderHitch.disabled=!loaderAtStand(s,p)||(earth.mounted&&earth.amount>0)||!earth.mounted&&!!fleetDamage?.broken('loader');
 uiText(loaderHitch,earth.mounted?'Deixar pá no pátio':'Engatar pá');
 earthJoystick.hidden=!earth.mounted||!!fleetDamage?.broken('loader');
 scoopButton.hidden=!earth.mounted||!!fleetDamage?.broken('loader');
 scoopButton.disabled=earth.amount>=EARTH_CAPACITY;
 uiText(scoopButton,earth.amount>=EARTH_CAPACITY?'Concha cheia · 100%':'Recolher · '+Math.round(earth.amount/EARTH_CAPACITY*100)+'%');
 guidanceEarth.hidden=!earth.stand||earth.mounted;
 uiText(el('loaderAmount'),Math.round(earth.amount/EARTH_CAPACITY*100)+'%');
}
function applyLoaderHitch(){
 if(towing.cable){largeSay('Solte o cabo antes de engatar a pá.');return;}
 if(!tractorDrive||!earth.mounted&&fleetDamage?.broken('loader'))return;
 const detached=earth.mounted,r=earth.hitch(tractorDrive.pose);
 if(r.ok){if(detached)loaderAutoHitch.hold('loader');tractor.setLoader(earth.mounted,earth.stand);loaderTouch.reset();save();}
 largeSay(r.message);syncEarthHud();
}
function loaderMouthDown(){
 tractor.bucketFrame.updateWorldMatrix(true,false);
 const m=tractor.bucketFrame.matrixWorld.elements;
 return m[9]/Math.hypot(m[8],m[9],m[10])<-.48;
}
function workEarth(manual=false,from=null,points=null,limit=manual?10:5){
 if(!tractorDrive||!earth.mounted||fleetDamage?.broken('loader'))return 0;
 if(!points)points=tractor.bucketEdge(loaderEdgeB);
 if(manual&&loaderMouthDown()){largeSay('Recolha um pouco a concha para segurar a terra.');return 0;}
 const out=collectSoil(earth,from??points,points,{limit,margin:.19});
 if(manual){largeSay(out.gained?'Terra recolhida. Levante a concha para transportar.':out.reason==='air'?'Encoste a borda ou um dos cantos da pá no solo.':'Confira a capacidade da concha ou se existe um obstáculo físico.');if(out.gained)save();}
 return out.gained;
}
function earthHint(){
 if(!tractorDrive||!earth.stand)return;
 const p=tractorDrive.pose,q=earth.stand;
 const dx=q.x-p.x,dz=q.z-p.z,dist=Math.hypot(dx,dz),a=p.yaw-Math.atan2(dx,dz);
 const side=Math.cos(a)>.64?'à frente':Math.cos(a)<-.64?'atrás':Math.sin(a)>.1?'à direita':'à esquerda';
 largeSay(dist<3?'Pare na vaga amarela, voltado para a pá.':'Pátio da pá a '+Math.round(dist)+' células '+side+'.');
}
function startTractor(request){
 if(fleetGuard('tractor'))return;
 if(isCampaign&&!campOwned('tractor'))return;
 if(isCampaign&&!campNearVehicle('tractor')){campLocateVehicle('tractor');return;}
 if(mode!=='map'){leave();if(mode!=='map')return;}
 bigTraction=createMudTraction(mudPatches,'tractor');largeNotice=loaderDigCredit=0;
 pauseHelpers();
 setMark(false);closePanel();storeView();
 tractorDrive=weightedDrive('tractor',tractorPose,(x,z,yaw)=>{fellVehicleTrees('tractor',tractorDrive?.pose??tractorPose,{x,z,yaw});return canTractor(x,z,yaw)&&(isSandbox||!largeRack.movementBlock({x,z,yaw},tractorDrive?.pose??tractorPose));},
  {beforeMove:(a,b,s)=>pushWithLoader(a,b,s)&&towStep(a,b),afterMove(p,travel){
   if(travel<0&&!largeRack.attached)updateLargeAutoHitches(p,true,true);
   if(travel>.0001){const r=largeRack.work(farm,p,isSandbox);if(isSandbox)noteFreeWork(r);else compactDirty||=!!r.changed;if(r.reason&&largeNotice<=0)largeSay(r.reason);}}});
 enter('tractor',SET7_NAMES.tractor);tractor.root.visible=true;largeHitch.hidden=false;yardGuide.hidden=!largeYard;
 largeAutoHitch.reset();loaderAutoHitch.reset();updateLargeAutoHitches(tractorDrive.pose,false);
 tractor.render(gradeTractor(tractorDrive.pose));beginTractorView();syncLargeHud();syncEarthHud();
 if((request==='plow'||request==='seed')&&largeRack.attached!==request)largeSay('Para este serviço, engate '+(request==='plow'?'o arado.':'a semeadeira.')+' '+toolYardNote(largeYard,tractorDrive.pose));
}
let loaderSweep=null;
function pushWithLoader(from,to,speed){
 if(!fleetImpact(from,to,speed,'tractor'))return false;
 if(!sandboxTrees||!earth.mounted||!loaderSweep)return true;
 const {u,v,y}=loaderSweep;
 const edge=p=>({x:p.x+u*Math.cos(p.yaw)+v*Math.sin(p.yaw),z:p.z-u*Math.sin(p.yaw)+v*Math.cos(p.yaw),y:y+earth.height(p.x,p.z)});
 const logs=moveFallenLogs(edge(from),edge(to));
 if(logs.blocked)largeSay('Tronco preso. Contorne e empurre pelo outro lado.');
 else if(logs.moved)largeSay('Tronco deslocado · continue empurrando para liberar a terra.');
 return !logs.blocked;
}
function moveTractor(dt,dirs){
 if(aux){moveAux(dt,dirs);return;}
 const {throttle,turn}=vehicleAxes(dirs,drivingTouch.state),pose=tractorDrive.pose;
 const grip=bigTraction.step(pose,dt,largeAutoHitch.driveInput(throttle)),s=loaderTouch.state;
 let digging=false,loaderPressure=false,opening=false;loaderSweep=null;
 if(earth.mounted&&!fleetDamage?.broken('loader')){
  const lift=s.held?s.forward:Number(loaderKeys.has('KeyI'))-Number(loaderKeys.has('KeyK'));
  const tip=s.held?s.x:Number(loaderKeys.has('KeyL'))-Number(loaderKeys.has('KeyJ'));
  const p=gradeTractor(pose);
  tractor.bucketEdge(loaderEdgeA);
  loaderPressure=lift<-.06||tip<-.06;opening=tip>.06;
  tractor.controlLoader(lift,tip,dt,p.ground,p.cutGround,p.pitch);
  if(sandboxTrees)tractor.render({...p,travel:0,dt:0});
  tractor.bucketLip(lip);
  if(sandboxTrees){
   const dx=lip.x-pose.x,dz=lip.z-pose.z,c=Math.cos(pose.yaw),sn=Math.sin(pose.yaw);
   loaderSweep={u:dx*c-dz*sn,v:dx*sn+dz*c,y:lip.y-earth.height(pose.x,pose.z)};
  }
  digging=loaderEdgeA.some(q=>q.y-earth.height(q.x,q.z)<=.20)&&!loaderMouthDown();
 }
 const travel=tractorDrive.update(dt,digging?Math.min(.42,grip.throttle):grip.throttle*(towing.cable?.target?.drag??1),turn),p=tractorDrive.pose;
 updateLargeAutoHitches(p);
 tractor.render({...gradeTractor(p),travel:travel+Math.sign(throttle)*grip.spin,dt});
 if(earth.mounted&&!fleetDamage?.broken('loader')){
  const points=tractor.bucketEdge(loaderEdgeB);
  const pressure=(travel>.002||loaderPressure)&&!(opening&&loaderMouthDown());
  if(pressure&&earth.amount<EARTH_CAPACITY){
   loaderDigCredit=Math.min(7,loaderDigCredit+dt*(isSandbox?54*Math.max(.12,Math.min(1,Math.max(Math.abs(grip.throttle),Math.abs(s.forward),Math.abs(s.x)))):72));const limit=Math.floor(loaderDigCredit);
   if(limit){loaderDigCredit-=limit;workEarth(false,loaderEdgeA,points,limit);}
  }else loaderDigCredit=0;
 }
 largeNotice-=dt;
 largeTools.render(largeRack,p,dt,travel);
 if(earth.mounted)syncLargeHud(mudStatusText[grip.state],digging?(isSandbox?'Pá baixa · empurre troncos ou recolha terra':'Pá no solo · avance devagar para recolher'):'Analógico da pá · ↑ levantar · → despejar');
 else syncLargeHud(mudStatusText[grip.state]);
 syncEarthHud();applyTractorCamera(dt);
}
function headerClear(x,z,yaw,head=selectedHead){
 const land=isSandbox&&heavyGround?{...world,agroBlockAt:i=>baseAgroBlock(i)}:world;
 return !agroFootprintBlock(land,x,z,yaw,head.foot,(i,a,b)=>land.agroBlockAt(i)||
  trailerOccupies(compactHaul?.trailer,a,b,.035)||(isSandbox&&heavyGround&&!heavyPointClear('combine',a,b))||
  isCampaign&&(spareBodies().some(([k,p])=>vehicleCovers(k,p,a,b,.035))||vehicleCovers('compact',compactHaul?.pose,a,b,.035)||compactRack?.ownOccupies(a,b)));
}
// O contorno justo é o de antes da correção de tamanho. Vale para aceitar o lugar
// gravado nas partidas e para a máquina sair dele andando.
const snugCombineBody=[[0,0],[-.48,-1.4],[.48,-1.4],[-.64,-.86],[.64,-.86],[-.85,.44],[.85,.44],[.96,.74],[-.32,1.32],[.32,1.32],[0,1.32]];
const bareCombineBody=[[0,0],[-.55,-1.61],[.55,-1.61],[-.74,-.99],[.74,-.99],[-.98,.51],[.98,.51],[1.1,.85],[-.32,1.32],[.32,1.32],[0,1.32]];
const combineRests=(plot,x,z,yaw)=>combineFieldSpace(plot,x,z,yaw)||combineFieldSpace(plot,x,z,yaw,false,snugCombineBody);
const combineStep=(plot,from,q)=>combineFieldSpace(plot,q.x,q.z,q.yaw)||
 combineFieldSpace(plot,q.x,q.z,q.yaw,false,snugCombineBody)&&!combineFieldSpace(plot,from.x,from.z,from.yaw);
function combineFieldSpace(plot,x,z,yaw,helper=false,body=bareCombineBody){
 // Tight working area plus headlands, only where the base map is safe.
 if(!helper&&!combineTransit&&!isCampaign&&(x<plot.x-2.4||z<plot.z-2.4||x>plot.x+plot.width+1.4||z>plot.z+plot.depth+1.4))return false;
 const land=isSandbox&&heavyGround?{...world,agroBlockAt:(i)=>baseAgroBlock(i)}:world;
 if(!helper&&!looseGrain&&!headerClear(x,z,yaw))return false;
 const match=!helper&&looseGrain?headerApproach(looseGrain,{x,z,yaw}):null;
 if(!helper)return !agroFootprintBlock(land,x,z,yaw,body,(i,a,b)=>land.agroBlockAt(i)||
  (match&&selectedHead.contains(looseGrain,a,b,.06)&&(!match.aligned||match.gap<-.05))||
  trailerOccupies(compactHaul?.trailer,a,b,.035)||(isSandbox&&heavyGround&&!heavyPointClear('combine',a,b))||
  isCampaign&&(spareBodies().some(([k,p])=>vehicleCovers(k,p,a,b,.035))||vehicleCovers('compact',compactHaul?.pose,a,b,.035)||compactRack?.ownOccupies(a,b)));
 return canCombineCross(land,x,z,yaw,(a,b)=>(isSandbox&&heavyGround&&!heavyPointClear('combine',a,b))||trailerOccupies(compactHaul?.trailer,a,b,.035)||
  isCampaign&&(spareBodies().some(([k,p])=>vehicleCovers(k,p,a,b,.035))||vehicleCovers('compact',compactHaul?.pose,a,b,.035)||compactRack?.ownOccupies(a,b)));
}
function fieldTractorSpace(plot,x,z,yaw){
 return x>=plot.x-2.45&&z>=plot.z-2.45&&x<=plot.x+plot.width+1.45&&z<=plot.z+plot.depth+1.45&&canTractor(x,z,yaw);
}
function fieldVehiclePose(p,combine){
 const choices=[
  {x:p.x+.42,z:p.z-1.45,yaw:0},{x:p.x+.42,z:p.z+p.depth+.23,yaw:Math.PI},
  {x:p.x-1.42,z:p.z+.42,yaw:Math.PI*.5},{x:p.x+p.width+.3,z:p.z+.42,yaw:-Math.PI*.5}
 ];
 for(let z=0;z<p.depth;z++)for(let x=0;x<p.width;x++)if(x<3||z<3)choices.push({x:p.x+x,z:p.z+z,yaw:0});
 // Prefer a lane with a clear run-up and room to reverse off a parked head.
 if(combine&&!looseGrain){
  const cx=p.x+(p.width-1)/2,cz=p.z+(p.depth-1)/2;
  const edge=[{x:cx,z:p.z-1.75,yaw:0},{x:cx,z:p.z+p.depth+.75,yaw:Math.PI},
   {x:p.x-1.75,z:cz,yaw:Math.PI/2},{x:p.x+p.width+.75,z:cz,yaw:-Math.PI/2}];
  for(const q of [...edge,...choices.slice(0,32)]){
   const s=Math.sin(q.yaw),c=Math.cos(q.yaw);
   if([0,-.2,-.4,-.62,.35,.7].every(d=>combineFieldSpace(p,q.x+s*d,q.z+c*d,q.yaw)))return q;
  }
 }
 const safe=combine?combineFieldSpace:fieldTractorSpace;
 return choices.find(q=>safe(p,q.x,q.z,q.yaw))??null;
}
function campaignDockPoint(){
 const dock=parkedManual?.dock??drive?.dock;
 return dock?{x:dock.centerX,z:dock.centerZ}:null;
}
function chooseCampaignDock(p){
 return chooseFarmDock(p,r=>{
  if(!farm.check(r).ok)return false;
  const d={centerX:r.x+.5,centerZ:r.z+.5,width:r.width,depth:r.depth};
  for(let z=p.z-1;z<p.z+p.depth+1;z+=.5)for(let x=p.x-1;x<p.x+p.width+1;x+=.5)
   if(unloadAvailability({...p,tank:1,stock:0},{x,z,speed:0},d).ok&&
    [0,Math.PI/2,Math.PI,-Math.PI/2].some(yaw=>combineFieldSpace(p,x,z,yaw,false,snugCombineBody)))return true;
  return false;
 });
}
function placeCampaignCombine(p,saved,bay=null){
 const clear=(q)=>q&&[q.x,q.z,q.yaw].every(Number.isFinite)&&combineRests(p,q.x,q.z,q.yaw);
 const dock=p?chooseCampaignDock(p):null;
 const chosen=bay?clear(bay)?bay:null:clear(saved)?saved:p?fieldVehiclePose(p,true):null;
 if(!chosen||!findVehicleExit('combine',chosen,canWalk))return false;
 const visual=makeCombine(dock);
 lastManualCombine={id:p?.id??0,x:chosen.x,z:chosen.z,yaw:chosen.yaw};
 parkedManual={visual,dock};
 visual.render({...gradeTractor(lastManualCombine,'combine'),down:false,load:p?p.tank/harvestTankCapacity(p):0});
 if(dock?.external)env.refreshAgriculture(dock);
 return true;
}
function startDrive(id,tool){
 if(fleetGuard(tool==='harvest'?'combine':'tractor'))return;
 if(isCampaign&&(tool!=='harvest'||id!==starterId||!campaign.state().combine||!parkedManual||vehicleDistance('combine',lastManualCombine,walk?.x,walk?.z)>1.1||!walk))return;
 const p=farm.get(id);if(!p)return;
 const combine=tool==='harvest';
 const old=lastManualCombine;
 const usePark=combine&&old?.id===id&&parkedManual&&combineRests(p,old.x,old.z,old.yaw);
 const pose=usePark?old:fieldVehiclePose(p,combine);
 if(!pose||isCampaign&&!usePark){const message=document.createElement('p');message.textContent='Não há entrada segura para esta máquina neste campo.';panelBody.prepend(message);return;}
 if(mode!=='map')leave();
 if(mode!=='map')return;
 pauseHelpers();
 const kept=usePark?parkedManual:null;
 if(kept)parkedManual=null;else if(combine)clearParkedCombine();
 setMark(false);closePanel();storeView();
 const dock=combine?(isCampaign&&kept?kept.dock:chooseFarmDock(p,r=>farm.check(r).ok)):null;
 const work=(x,z,dx,dz,foot)=>{
  if(!combine)return farm.work(id,tool,x,z,dx,dz,foot);
  if(looseGrain||!drive?.visual?.lowered||!engineRunning()||drive.unloading)return {changed:0};
  return selectedHead.work(farm,id,x,z,dx,dz);
 };
 if(kept)kept.visual.setDock(dock);
 const d=combine?createCombineDrive(pose,(x,z,yaw)=>{const from=drive?.d??pose;fellVehicleTrees('combine',from,{x,z,yaw});return combineStep(p,from,{x,z,yaw});},work,dock):createFieldTractorDrive(pose,(x,z,yaw)=>{fellVehicleTrees('drive',drive?.d??pose,{x,z,yaw});return fieldTractorSpace(p,x,z,yaw);},work);
 drive={id,tool,d,dock,visual:combine?(kept?.visual??makeCombine(dock)):null,pulse:0,unloading:0,unloadTo:null,amount:0,dirty:false};
 if(combine)d.pipeSide=1;
 const title={plow:SET7_NAMES.tractor+' · Arado',seed:SET7_NAMES.tractor+' · Semeadeira',harvest:SET7_NAMES.combine+' · '+cropName(p)}[tool];
 enter(combine?'combine':'drive',title);
 implement.setAttribute('aria-pressed','false');uiText(implement,'Baixar implemento');
 if(dock?.external)env.refreshAgriculture(dock);
 visual.setDriving(id);
 tractor.root.visible=!combine;syncDrive(p,0);
 if(!combine)tractor.render(gradeTractor(tractorState()));
 beginTractorView();

}
function syncDrive(p,travel=0){
 const g=drive,c=farm.coverage(p),cap=harvestTankCapacity(p);
 if(g.visual&&!g.initialized){g.initialized=true;g.visual.render({...electrics,...gradeTractor(g.d,'combine'),speed:g.d.speed,down:g.d.down,travel,dt:0,load:p.tank/cap,unloading:g.unloading>0,unloadTo:g.unloadTo,aimOnly:g.pending});}
 let status;
 if(g.tool==='plow')status='Arado: '+(p.area-c.raw)+'/'+p.area;
 else if(g.tool==='seed')status='Semeado: '+c.seeded+'/'+p.area;
 else status='Tanque: '+p.tank+'/'+cap+' · Estoque: '+p.stock+' un. · Cultura em pé: '+c.seeded;
 let canUnload=false;
 if(g.tool==='harvest'){
  const result=unloadAvailability(p,g.d,g.dock,g.unloading),tank='Tanque '+p.tank+'/'+cap;
  canUnload=result.ok&&!!dischargePoint(g.d,g.dock);g.brief=tank+' · '+result.label;
  if(g.pending)g.brief=status='Posicionando tubo…';
  else if(result.reason==='busy')status+=' · Descarregando '+g.amount;
  else if(result.reason==='far'){
   const dx=g.dock.centerX-g.d.x,dz=g.dock.centerZ-g.d.z,heading=driverRightAngle(g.d.yaw,Math.atan2(dx,dz));
   const arrows=['↑','↗','→','↘','↓','↙','←','↖'],index=(Math.round(heading/(Math.PI/4))+8)%8;
   const way='Doca '+arrows[index]+' '+Math.max(1,Math.ceil(result.gap))+' células';status+=' · '+way;
   g.brief=tank+(p.tank>=cap?' cheio':'')+' · '+way;
  }else if(result.ok&&!canUnload)g.brief=status='Alinhe a grade do lado da escada';
  else status+=' · '+result.label;
  unload.title=result.ok&&!canUnload?status:result.label;
  g.visual.setDockReady(canUnload);
  const cartReady=!!compactHaul?.trailer&&(!isCampaign||campaign.state().tractor);
  cartUnload.hidden=!cartReady;compactSwitch.hidden=isCampaign||!compactHaul?.pose;
  if(compactHaul?.pose)uiText(compactSwitch,'Voltar ao trator pequeno');
  if(cartReady){
   const t=trailerReceiveStatus(p,g.d,compactHaul.trailer,compactHaul.cargo,g.unloading,compactHaul.crop);
   cartUnload.disabled=!t.ok;cartUnload.title=t.reason;
   if(p.tank&&g.unloading===0&&Math.hypot(compactHaul.trailer.x-g.d.x,compactHaul.trailer.z-g.d.z)<5)
    status+=' · '+t.reason;
  }
  implement.hidden=!!looseGrain||!!g.releasing;
  uiText(implement,g.d.down?'Levantar plataforma':'Baixar plataforma');
  if(g.releasing)g.brief=status='Apoiando a plataforma no chão…';
  else if(looseGrain){
   const {gap,aligned}=headerApproach(looseGrain,g.d);
   const dist=Math.hypot(looseGrain.x-g.d.x,looseGrain.z-g.d.z);
   g.brief=status=!g.separated&&Math.abs(gap)<.32?'Plataforma solta · recue para se afastar':
    selectedHead.label+' a '+dist.toFixed(1)+' células · '+(aligned&&gap>0?'avance para engatar':'alinhe o alimentador');
  }else if(!g.unloading&&(!p.tank||g.d.down&&p.tank<cap)){
   const tip=!selectedHead.accepts(p.crop)?wrongHead():!g.d.down?'Baixe a plataforma':!g.visual.lowered?'Baixando…':farm.stage(p)!=='ripe'?'Aguarde a maturação':'Avance para colher '+cropName(p).toLowerCase();
   g.brief=status=tank+' · '+tip;
  }
 }else if(!g.d.down)status+=' · Implemento levantado';
 uiText(el('operationInfo'),status);
 unload.hidden=g.tool!=='harvest';unload.disabled=!canUnload;
}
function toggle(){
 if(aux){toggleAux();return;}
 if(!drive||drive.unloading>0)return;
 if(isCombine()){
  if(looseGrain||drive.releasing||!engineRunning())return;
  if(!drive.d.down&&!selectedHead.accepts(farm.get(drive.id)?.crop)){vehicleQuickNotice(wrongHead());return;}
 }
 const down=drive.d.toggle(),noun=isCombine()?'plataforma':'implemento';implement.setAttribute('aria-pressed',String(down));uiText(implement,(down?'Levantar ':'Baixar ')+noun);syncDrive(farm.get(drive.id));
}
function emptyTank(){
 if(!drive||drive.releasing||drive.tool!=='harvest'||!unloadAvailability(farm.get(drive.id),drive.d,drive.dock,drive.unloading).ok)return;
 const target=dischargePoint(drive.d,drive.dock);
 if(target)beginTransfer(target,false);
}
function beginTransfer(target,cart){
 drive.toCart=cart;
 drive.unloadTo=target;drive.pending=true;drive.unloading=1;
 keys.clear();drivingTouch.reset();syncDrive(farm.get(drive.id));
}
function finishTransfer(g){
 const result=g.toCart?compactHaul.intake(farm,g.id,g.d,0):farm.unload(g.id);
 g.pending=false;
 if(!result.ok){g.unloading=0;g.unloadTo=null;return;}
 if(g.toCart)drawCompact(.04);
 g.unloading=1.12;g.amount=result.quantity;refresh();save();syncDrive(farm.get(g.id));
}
function moveDrive(dt,all=[]){
 const g=drive;if(!g.pending)g.unloading=Math.max(0,g.unloading-dt);if(!g.unloading)g.unloadTo=null;
 const combine=isCombine(),locked=g.unloading||g.releasing,active=new Set(locked?[]:all);
 const {throttle,turn}=vehicleAxes(active,locked?null:drivingTouch.state);
 const previous=g.d.speed;
 const liningUp=combine&&looseGrain&&headerApproach(looseGrain,g.d);
 const coupling=liningUp&&liningUp.aligned&&liningUp.gap<.75&&liningUp.gap>=0;
 const m=g.d.update(dt,coupling?Math.min(.28,throttle):throttle,turn);
 if(combine&&looseGrain)approachHeader(g);
 if(m.changed)g.dirty=true;
 g.pulse-=dt;
 if(g.pulse<=0){if(g.dirty){refresh();g.dirty=false;}g.pulse=.10;syncDrive(farm.get(g.id));}
 if(combine){
  const p=farm.get(g.id),cap=harvestTankCapacity(p);
  g.visual.render({...electrics,...gradeTractor(g.d,'combine'),speed:g.d.speed,braking:Math.abs(previous)>Math.abs(g.d.speed)+.001,
   travel:m.travel,dt,down:g.d.down||g.releasing,cut:m.changed>0,
   working:engineRunning()&&g.d.down&&g.d.speed>=0&&selectedHead.accepts(p.crop)&&p.tank<cap&&!g.unloading,load:p.tank/cap,unloading:g.unloading>0,unloadTo:g.unloadTo,aimOnly:g.pending});
  if(g.releasing&&g.visual.lowered){
   g.releasing=false;looseGrain=parkedHeader(g.d);g.separated=false;
   g.visual.park(gradeTractor(looseGrain,'combine'));syncDrive(p);save();
  }
  if(g.pending&&g.visual.aligned)finishTransfer(g);
  applyTractorCamera(dt);
 }else{
  tractor.render({...gradeTractor(tractorState()),travel:m.travel,dt});applyTractorCamera(dt);
 }
}
function clearHelperCombine(){
 if(!helperCombine)return;
 helperCombine.dispose();helperCombine=null;
 const old=helperDock;helperDock=null;if(old?.external)env.refreshAgriculture(old);
}
function stepHelpers(dt){
 const result=helpers.frame(dt),views=result.views??(result.view?[result.view]:[]);
 helperDirty||=result.changed;
 let shownCombine=false;
 for(const v of views){
  if(v.machine==='combine'&&v.motion){
   if(parkedManual)clearParkedCombine();
   shownCombine=true;
   const expected=headFor(farm.get(v.id).crop);
   if(helperCombine&&expected!==selectedHead){helperCombine.dispose();helperCombine=null;helperDock=null;}
   selectedHead=expected;
   if(!helperCombine)helperCombine=makeCombine(null);
   if(helperDock!==v.dock){
    const old=helperDock;helperDock=v.dock;helperCombine.setDock(helperDock);
    if(old?.external)env.refreshAgriculture(old);
    if(helperDock?.external)env.refreshAgriculture(helperDock);
   }
   const p=farm.get(v.id);
   const cutting=v.kind==='harvest'&&v.motion.down;
   helperCombine.render({...gradeTractor(v.motion,'combine'),dt,travel:v.motion.speed*dt,speed:v.motion.speed,down:cutting,working:cutting,cut:cutting&&p.tank>helperCombine.priorGrain,pipe:v.kind==='deliver',load:p.tank/harvestTankCapacity(p),unloading:v.unloading});
   helperCombine.priorGrain=p.tank;helperCombine.setDockReady(v.unloading);
  }else if(v.machine==='tractor'&&v.motion){
   if(largeRack.attached&&!!v.motion.down!==largeRack.lowered){
    if(v.motion.down)largeRack.toggle({...v.motion,speed:0});else largeRack.raise();
   }
   tractor.render({...gradeTractor(v.motion),dt});largeTools.render(largeRack,v.motion,dt,v.motion.travel);
  }
 }
 if(!shownCombine&&helperCombine&&combinePark){
  const p=farm.get(combinePark.id);
  helperCombine.render({...gradeTractor(combinePark,'combine'),dt,load:p?p.tank/harvestTankCapacity(p):0});helperCombine.setDockReady(false);
 }
 if(!views.length){if(result.views&&!helpers.itineraryRunning&&mode==='map')announce('Roteiro concluído. Os grãos ficaram nas docas dos campos.');return;}
 if(mode==='map'&&!marking&&!panel.open){
  if(result.views){
   const jobs=['tractor','combine'].map((key,i)=>{const st=helpers.itineraryStatus(key);return (i?'Colheitadeira':'Trator')+': '+(st?.id?'campo '+st.id+' · ':'')+(HELPER_LABELS[st?.kind]??'');});
   uiText(hint,jobs.join(' | '));
  }else{
   const v=views[0],p=farm.get(v.id),left=farm.secondsLeft(p),plan=helpers.get(p.id);
   uiText(hint,'Campo '+p.id+' · '+HELPER_LABELS[v.kind]+(v.kind==='grow'?' · '+growTime(left):'')+' · Ciclos: '+plan.cycles);
  }
 }
}
const keyDir={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
function resetFlightTouch(){flightKeys.clear();flightDirection.reset();flightAltitude.reset();}
function flightFace(){
 planeControls.classList.toggle('plane-swapped',planeInvert);
 planeSwap.setAttribute('aria-pressed',String(planeInvert));
}
const planeFloor=(x,z)=>isSandbox?earth.height(x,z):0;
function validSavedRunway(r){
 return r&&['x','z'].includes(r.axis)&&[r.x,r.z,r.width,r.depth].every(Number.isSafeInteger)&&r.x>=2&&r.z>=2&&r.x+r.width<world.W-1&&r.z+r.depth<world.H-1&&
  [19,21,25].includes(r.axis==='x'?r.width:r.depth)&&(r.axis==='x'?r.depth:r.width)===5;
}
function runwayHasCrops(){for(let z=airstrip.z;z<airstrip.z+airstrip.depth;z++)for(let x=airstrip.x;x<airstrip.x+airstrip.width;x++)if(farm.contains(world.idx(x,z)))return true;return false;}
function clearPlaneGround(x,z){
 if(!canPlaneCrossGround(world,x,z))return false;
 if(!isSandbox)return true;
 const h=planeFloor(x,z);
 return [[0,0],[-.7,0],[.7,0],[0,-.7],[0,.7]].every(([u,v])=>Math.abs(planeFloor(x+u,z+v)-h)<.25&&
  !sandboxTrees?.blocks(x+u,z+v,.18,env.treePresent)&&!demolition?.blocks(x+u,z+v,.18)&&!(riverTrial?.depth(x+u,z+v)>.09));
}
// Recovery never alters the terrain or restores a demolished runway.
function recoveryRunway(){
 if(!isSandbox||!runwayRemoved)return airstrip;
 const a={x:airstrip.x+2,z:airstrip.z+2};
 for(let d=0;d<45;d++)for(let dz=-d;dz<=d;dz++)for(let dx=-d;dx<=d;dx++){
  if(Math.max(Math.abs(dx),Math.abs(dz))!==d)continue;
  const x=a.x+dx,z=a.z+dz;
  if(x<5||z<5||x>world.W-6||z>world.H-6||!clearPlaneGround(x,z))continue;
  if(fleetTargets().some(t=>t.id!=='plane'&&t.contains(x,z)))continue;
  return {x:x-2,z:z-2,width:5,depth:5,axis:airstrip.axis};
 }
 return null;
}
function planeMessage(text){planeNotice=2.6;uiText(el('operationInfo'),text);}
function startPlane(){
 if(fleetGuard('plane'))return;
 if(isCampaign&&!campOwned('plane'))return;
 if(isCampaign&&planeState?.ground&&!campNearVehicle('plane')){campLocateVehicle('plane');return;}
 if(mode!=='map'){leave();if(mode!=='map')return;}
 if(!planeMesh){announce('Não encontrei espaço livre para uma pista nesta partida.');return;}
 setMark(false);closePanel();storeView();
 planeView={first:false,yaw:0,pitch:0};planeChanged=0;planeCells=0;planeFertTime=0;planeSprayLast=null;planeSpraying=false;
 resetFlightTouch();enter('plane',SET7_NAMES.plane);
 // Em voo o motor já está ligado.
 if(!planeState.ground){engineOn=true;syncEngine();}
 uiText(el('exit'),'Sair do avião');uiText(planeCamera,'Câmera: 3ª pessoa');planeCamera.setAttribute('aria-pressed','false');
 planeSpray.setAttribute('aria-pressed','false');uiText(planeSpray,'Soltar adubo');
 flightFace();applyPlaneCamera(.04,true);
 planeMessage(canRecoverPlane(planeState,airstrip)?'Fora da pista? Toque em Voltar à pista para recuperar o avião.':planeState.ground?'Toque em Decolar. Depois use um analógico para virar e o outro para subir ou descer.':'Direção de um lado, altura do outro. Voe baixo sobre uma plantação para adubar.');
}
function applyPlaneCamera(dt,instant=false){
 if(!planeView||!planeState)return;
 const s=planeState,first=planeView.first,portrait=camera.aspect<.93;
 const fov=first?(portrait?76:66):(portrait?59:53);
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
 planeMesh.interior(first);
 const yaw=s.yaw+planeView.yaw;
 if(first){
  planeMesh.eye(planeEye);camera.position.copy(planeEye);
  const pitch=s.pitch+planeView.pitch-.045;
  planeAim.copy(planeEye).add(planeOffset.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)));
  camera.up.set(0,1,0).applyQuaternion(planeMesh.root.quaternion);camera.lookAt(planeAim);
 }else{
  const arm=portrait?9.0:6.6;
  planeEye.set(s.x-Math.sin(yaw)*arm,s.y+(portrait?3.12:2.6)+planeView.pitch*2.8,s.z-Math.cos(yaw)*arm);
  camera.position.lerp(planeEye,instant?1:Math.min(1,dt*7));
  planeAim.set(s.x+Math.sin(s.yaw)*1.8,s.y+.72,s.z+Math.cos(s.yaw)*1.8);
  camera.up.set(0,1,0);camera.lookAt(planeAim);
 }
}
function togglePlaneView(){
 if(!planeView)return;
 planeView.first=!planeView.first;planeView.pitch=0;planeView.yaw=0;
 uiText(planeCamera,planeView.first?'Câmera: 1ª pessoa':'Câmera: 3ª pessoa');
 planeCamera.setAttribute('aria-pressed',String(planeView.first));applyPlaneCamera(.04,true);
}
function onPlaneRecovery(){
 resetFlightTouch();planeSpraying=false;planeFertTime=0;planeSprayLast=null;lookDrag=null;
 planeSpray.setAttribute('aria-pressed','false');uiText(planeSpray,'Soltar adubo');
 if(planeView){planeView.yaw=0;planeView.pitch=0;}
 planeMesh.render(planeState,0,false,planeFloor(planeState.x,planeState.z));applyPlaneCamera(.04,true);
 planeMessage(runwayRemoved?'Avião recuperado em solo firme. Decole manualmente.':'Avião de volta à pista. Toque em Decolar para voar de novo.');
 save();
}
function assistPlane(){
 const s=planeState;if(!planeView||!s)return;
 if(isSandbox&&runwayRemoved){
  if(s.recovery>0||s.ground&&!clearPlaneGround(s.x,s.z)){const r=recoveryRunway();if(r){s.recovery=1;recoverPlane(s,r,planeFloor);onPlaneRecovery();}else planeMessage('Não há espaço firme para recuperar o avião.');return;}
  if(s.assist)s.assist=null;
  planeMessage('Pista removida. Acelere e suba pelo analógico em solo firme; pouso manual.');return;
 }
 if(recoverPlane(s,airstrip,planeFloor)){onPlaneRecovery();return;}
 if(s.assist){s.assist=null;planeMessage('Agora você está no comando.');return;}
 if(s.ground){
  if(requestPlaneTakeoff(s,airstrip))planeMessage('Decolando pela pista…');
  else planeMessage('Volte à pista para usar a decolagem assistida.');
 }else if(requestPlaneLanding(s,airstrip,planeFloor)){
  planeSpraying=false;planeSpray.setAttribute('aria-pressed','false');uiText(planeSpray,'Soltar adubo');
  planeMessage('Pousando na pista…');
 }else planeMessage('Para o pouso assistido, voe baixo e aponte para o começo da pista.');
}
function togglePlaneSpray(){
 if(!planeView||!planeState||planeState.ground)return;
 if(!planeSpraying&&noFertilizer()){planeMessage(NO_FERTILIZER);return;}
 planeSpraying=!planeSpraying;planeSpray.setAttribute('aria-pressed',String(planeSpraying));uiText(planeSpray,planeSpraying?'Parar adubo':'Soltar adubo');
 if(planeSpraying&&!canApplyFertilizer(planeState,planeFloor))planeMessage('Adubo armado. Voe baixo e com as asas niveladas.');
}
function updatePlane(dt){
 const s=planeState,keys=(...codes)=>Number(codes.some(c=>flightKeys.has(c)));
 const turn=flightDirection.state.x+keys('KeyD','ArrowRight')-keys('KeyA','ArrowLeft');
 const power=flightDirection.state.forward+keys('KeyE','ShiftLeft','ShiftRight')-keys('KeyQ','ControlLeft','ControlRight');
 const lift=flightAltitude.state.forward+keys('KeyW','ArrowUp')-keys('KeyS','ArrowDown');
 const prev={x:s.x,z:s.z};
 let r=airstrip;
 if(isSandbox&&runwayRemoved){s.assist=null;if(s.recovery>0){r=recoveryRunway();if(!r){s.recovery=0;planeMessage('Solo irregular. Procure um ponto firme para recuperar.');return;}}}
 const event=stepAgroPlane(s,dt,{turn,power,lift},world,r,clearPlaneGround,planeFloor);
 if(event==='crashed'){
  resetFlightTouch();planeMessage('O avião caiu. Voltando à pista…');save();
 }else if(event==='recovered')onPlaneRecovery();
 if(s.ground&&planeSpraying){planeSpraying=false;planeSpray.setAttribute('aria-pressed','false');uiText(planeSpray,'Soltar adubo');}
 const treated=planeSpraying&&canApplyFertilizer(s,planeFloor);
 if(treated){
  planeSprayLast??=prev;planeFertTime-=dt;
  if(planeFertTime<=0){
   planeFertTime=.10;
   const n=farm.fertilize(sprayCells(planeSprayLast,s));planeChanged+=n;planeCells+=n;
   planeSprayLast={x:s.x,z:s.z};
   if(noFertilizer()){planeSpraying=false;planeSpray.setAttribute('aria-pressed','false');uiText(planeSpray,'Soltar adubo');planeMessage(NO_FERTILIZER);save();}
  }
 }else{planeFertTime=0;planeSprayLast=null;}
 planeMesh.render(s,dt,treated,planeFloor(s.x,s.z));applyPlaneCamera(dt);
 const recovery=isSandbox&&runwayRemoved?s.recovery>0||s.ground&&!clearPlaneGround(s.x,s.z):canRecoverPlane(s,airstrip);
 uiText(planeAssist,recovery?'Recuperar avião':isSandbox&&runwayRemoved?'Pista removida':s.assist?'Assumir controle':s.ground?'Decolar':'Pouso assistido');
 planeAssist.classList.toggle('plane-recover',recovery);
 planeSpray.disabled=s.ground||s.assist?.kind==='landing';
 planeNotice-=dt;
 if(planeNotice<=0){
  const cx=airstrip.x+(airstrip.width-1)/2,cz=airstrip.z+(airstrip.depth-1)/2;
  const d=Math.hypot(cx-s.x,cz-s.z),rel=Math.atan2(Math.sin(Math.atan2(cx-s.x,cz-s.z)-s.yaw),Math.cos(Math.atan2(cx-s.x,cz-s.z)-s.yaw));
  const way=['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(rel/(Math.PI/4))+8)%8];
  const msg=recovery?'Fora da pista · Toque em Voltar à pista':s.ground?'Na pista':'Altura '+s.y.toFixed(1).replace('.',',')+' · Pista '+way+' '+Math.round(d);
  uiText(el('operationInfo'),msg+' · Potência '+Math.round(s.power*100)+'%'+(planeSpraying?(treated?' · Adubando ('+planeCells+' células'+(isCampaign?', restam '+campaign.fertilizerStock():'')+')':' · Baixe e nivele as asas'):''));
 }
}
function trialPointAt(x,z,range){
 const mill=millTrial?.state().mill;
 if(mill&&Math.hypot(x-mill.x,z-mill.z)<=range)return {...mill,kind:'mill'};
 return trialStops.find(p=>Math.hypot(x-p.x,z-p.z)<=range||p.kind==='shop'&&marketView?.service(x,z));
}
function locateTrial(kind){
 const point=trialStops.find(p=>p.kind===kind);
 if(!point)return;
 if(mode!=='map')leave();
 closePanel();setMark(false);viewAt(point.x,point.z,11);trialFocus=point;
 announce(point.title+': toque na marca no chão ou em Abrir balcão.',['Abrir balcão',()=>showTrial(kind)]);return true;
}
function nearTrialFocus(){
 return !!trialFocus&&mode==='map'&&!marking&&Math.hypot(orbit.target.x-trialFocus.x,orbit.target.z-trialFocus.z)<2.4;
}
function openTrialCounter(kind){
 if(locateTrial(kind))showTrial(kind);
}
function inventoryRows(values){
 const list=document.createElement('dl');list.className='trial-inventory';
 for(const [name,count] of values){
  const row=document.createElement('div'),key=document.createElement('dt'),value=document.createElement('dd');
  key.textContent=name;value.textContent=String(count);row.append(key,value);list.append(row);
 }
 panelBody.append(list);
}
function trialBag(back=null){
 const s=millTrial.state(),bags=farm.baggedCrops();
 showPanel('Estoque');
 inventoryRows([
  ['Saldo de teste',trialMoney(s.cash)],['Minério de ferro bruto',s.ore],['Chapas de aço',s.plates],
  ['Trigo ensacado',bags.wheat??0],['Canola ensacada',bags.canola??0],['Milho ensacado',bags.corn??0],
  ['Farinha disponível',s.flour],['Fubá disponível',s.goods.cornmeal],['Óleo de canola',s.goods.oil],truckRow(),cartRow(),['Moenda',s.kit?'Na bolsa':s.mill?'No campo '+s.mill.id:s.orderAt!==null?'Encomendada':'Não comprada']
 ]);
 lines('Os grãos entram aqui depois de usar Ensacar grãos no campo.');
 const rows=document.createElement('div');rows.className='rows';panelBody.append(rows);
 rows.append(button('Como conseguir a primeira moenda',beginTrial));
 if(back)rows.append(button('Voltar ao balcão',()=>showTrial(back)));
}
function goTrialField(state){
 if(mode!=='map')leave();
 if(mode!=='map')return;
 closePanel();setMark(false);
 if(state.mill){viewAt(state.mill.x,state.mill.z,9);showTrial('mill');return;}
 goHome();const home=farm.get(starterId)??farm.list()[0];if(home)inspect(home.id);
}
function beginTrial(){
 const s=millTrial.state(),cfg=MILL_TRIAL;
 showPanel('Primeira moenda');
 inventoryRows([['Seu saldo',trialMoney(s.cash)],['Minério de ferro bruto',s.ore],['Chapas de aço',s.plates]]);
 if(s.kit||s.mill){
  trialCard('Próximo passo: seu campo',s.kit?'Leve a moenda e toque em Instalar moenda.':'Ensaque trigo no campo e faça farinha na moenda.',
   s.kit?'Levar moenda para o campo':'Usar minha moenda',()=>goTrialField(s),false,true);
 }else if(s.orderAt!==null){
  const ready=world.getClock()>=s.orderAt;
  trialCard('Próximo passo: a loja',ready?'Sua moenda está pronta para retirar.':'Sua encomenda está sendo feita.',
   'Ir à Loja agrícola',()=>openTrialCounter('shop'),!trialStops.some(p=>p.kind==='shop'),true);
 }else if(s.ore>=cfg.orePerOrder&&s.plates<cfg.platesPerOrder){
  trialCard('Troque o minério por chapas','Vá ao Posto de materiais e toque em Entregar 6 minérios. Você vai receber 3 chapas.',
   'Ir ao Posto de materiais',()=>openTrialCounter('ferrum'),!trialStops.some(p=>p.kind==='ferrum'),true);
  lines('Quer pular a entrega? A loja também vende a moenda pronta.');
 }else{
  trialCard('Próximo passo: a loja',s.plates>=cfg.platesPerOrder?'Suas chapas já estão no inventário. Use-as para encomendar ou compre a moenda pronta.':'Confira o que falta para comprar a moenda.',
   'Ir à Loja agrícola',()=>openTrialCounter('shop'),!trialStops.some(p=>p.kind==='shop'),true);
 }
 const rows=document.createElement('div');rows.className='rows';panelBody.append(rows);
 if(s.kit||s.mill||s.ore>=cfg.orePerOrder&&s.plates<cfg.platesPerOrder&&s.orderAt===null){
  const shop=button('Ir à Loja agrícola',()=>openTrialCounter('shop'));shop.disabled=!trialStops.some(p=>p.kind==='shop');rows.append(shop);
 }
 rows.append(button('Abrir inventário',()=>trialBag()));
}
function trialReply(kind,out){
 if(out.ok){millRunning=millTrial.state().grindAt!==null;save();}
 showTrial(kind,out.reason);
}
function trialCard(title,summary,label,action,disabled=false,primary=false){
 const box=document.createElement('section'),h=document.createElement('strong'),text=document.createElement('p'),b=button(label,action);
 box.className='trial-card';h.textContent=title;text.textContent=summary;b.disabled=disabled;if(primary)b.className='helper-primary';
 box.append(h,text,b);panelBody.append(box);return box;
}
function trialClock(due){
 const line=document.createElement('p');line.className='trial-clock';line.dataset.due=String(due);line.setAttribute('role','status');panelBody.append(line);
}
function syncTrialDialog(){
 const line=panelBody.querySelector('.trial-clock');
 if(!line)return;
 const remaining=Math.ceil(Math.max(0,Number(line.dataset.due)-world.getClock())*.4);
 if(remaining===0){showTrial(panel.dataset.trial);return;}
 uiText(line,'Faltam '+remaining+' s de jogo.');
}
function flourProgress(){return flourContract.delivered+' de '+FLOUR_GOAL+' sacas entregues';}
function syncOrderButton(){const title=el('orderTitle');if(isCampaign){uiText(title,'Meu objetivo');return;}uiText(title,flourContract.active?'Pedido '+flourContract.delivered+'/'+FLOUR_GOAL:shopOrders?.active?'Pedido '+shopOrders.active.delivered+'/'+shopOrders.active.quantity:flourContract.accepted?'Pedidos da loja':'Primeiro pedido');}
// Pedidos recorrentes, iguais nos dois modos; na Carreira, aceitos no balcão.
const goodPrice=k=>isCampaign?Object.values(CAMP_CHAINS).find(r=>r.item===k).price:{flour:MILL_TRIAL.flourPrice,cornmeal:MILL_TRIAL.cornmealPrice,oil:MILL_TRIAL.oilPrice}[k];
const orderPlace=isCampaign?'Mercado Agrícola':'Loja agrícola';
const clockText=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const orderLine=()=>{const o=shopOrders.active;return GOODS[o.item]+' '+o.delivered+'/'+o.quantity+' · '+clockText(shopOrders.secondsLeft);};
// Na Carreira os pedidos novos ficam no mural; aqui só se termina o que já estava aceito.
const ordersOpen=()=>!isCampaign&&flourContract.accepted&&!flourContract.active;
function showShopOrders(note=''){
 showPanel('Pedidos · '+orderPlace);panel.dataset.shopOrders='1';
 if(note)lines(note);
 const o=shopOrders.active;
 if(o){
  trialCard('Entregar '+o.quantity+' de '+GOODS[o.item],'Entregue: '+o.delivered+'/'+o.quantity+' · Bônus '+trialMoney(o.bonus)+' ao completar.','Abrir caminhão',startHaul,isCampaign&&!campNearVehicle('truck'),true);
  const time=document.createElement('p');time.className='order-clock';time.setAttribute('role','status');panelBody.append(time);
  lines('Leve com o caminhão, em quantas viagens quiser. A rota automática também conta. Cada carga é paga na entrega.');
  const row=document.createElement('div');row.className='rows';row.append(button('Desistir do pedido',()=>{if(saveLocked)return;shopOrders.cancel();syncOrderButton();save();showShopOrders('Pedido cancelado, sem custo.');}),button('Voltar',closePanel));panelBody.append(row);
  syncShopOrders();return;
 }
 if(!ordersOpen()){
  lines(isCampaign?'Os pedidos agora ficam no mural de encomendas, ao lado do Mercado Agrícola.':'Conclua o primeiro pedido de farinha para receber novos pedidos.');
  panelBody.append(button('Voltar',closePanel));return;
 }
 const here=!isCampaign||campNear(campSites.market);
 lines('Escolha um por vez. Você recebe o preço normal da carga e o bônus se completar no prazo. Perder o prazo não tem multa.');
 if(!here)lines('Vá ao Mercado Agrícola para aceitar.');
 for(const q of shopOrders.offers())trialCard(q.quantity+' de '+GOODS[q.item],
  'Carga '+trialMoney(q.quantity*goodPrice(q.item))+' + bônus '+trialMoney(q.bonus)+' · Prazo '+clockText(q.ticks*.4)+' de jogo.','Aceitar pedido',()=>{
   if(saveLocked||!ordersOpen()||isCampaign&&!campNear(campSites.market)||!shopOrders.accept(q.item))return;
   syncOrderButton();save();showShopOrders('Pedido aceito.');
  },!here);
 lines('Pedidos concluídos: '+shopOrders.completed+'.');panelBody.append(button('Voltar',closePanel));
}
function syncShopOrders(){
 const line=panelBody.querySelector('.order-clock');
 if(line&&shopOrders.active)uiText(line,'Tempo restante: '+clockText(shopOrders.secondsLeft)+' de jogo.');
}
function tickShopOrders(){
 const late=shopOrders?.tick();
 if(late){
  const text='O prazo do pedido de '+GOODS[late.item]+' acabou ('+late.delivered+'/'+late.quantity+'). Há novos pedidos.';
  save();if(panel.open&&panel.dataset.shopOrders)showShopOrders(text);else if(isTruck())sayTruck(text);else announce(text);
 }else if(panel.open&&panel.dataset.shopOrders)syncShopOrders();
}
// Depois de cada entrega: soma no pedido e paga o bônus quando ele se completa.
function recordShopOrder(k,amount){
 const o=shopOrders?.record(k,amount);if(!o)return;
 const paid=o.done?(isCampaign?campaign:millTrial).receiveBonus(o.bonus):0;
 orderNote+=o.done?' Pedido completo! Bônus de '+trialMoney(paid)+'.':' Pedido: '+o.delivered+'/'+o.quantity+'.';syncOrderButton();
}

function orderField(){
 const fields=farm.list(),home=farm.get(starterId)??fields[0];
 const p=fields.find(p=>(p.stockCrops.wheat??0)>0)
  ??fields.find(p=>p.crop==='wheat'&&(p.tank||farm.stage(p)==='ripe'))
  ??fields.find(p=>p.crop==='wheat'&&p.plantedAt!==null)
  ??fields.find(p=>p.crop==='wheat'&&farm.stage(p)==='planting')
  ??fields.find(p=>p.crop==='wheat'&&farm.stage(p)==='prepared')
  ??fields.find(p=>p.crop==='wheat')??home;
 return p;
}
function openOrderField(p=orderField()){
 if(p){setMark(false);viewAt(p.x+(p.width-1)/2,p.z+(p.depth-1)/2,11);inspect(p.id);}
}
function showFlourOrder(){
 showPanel('Primeiro pedido · Farinha');
 panel.dataset.flourOrder='start';
 syncFlourOrder();
}
function syncFlourOrder(){
 const s=millTrial.state(),remaining=FLOUR_GOAL-flourContract.delivered;
 let field,step=!flourContract.accepted?'offer':!remaining?'done':flourNextStep(remaining,{
  ...s,flour:s.flour+depotFlour(),clock:world.getClock(),cargo:haul.item==='flour'?haul.cargo:0,wheat:farm.baggedCrops().wheat??0,cart:compactHaul.crop==='wheat'?compactHaul.cargo:0
 });
 if(step==='field'&&(field=orderField())){
  const phase=farm.stage(field);
  step=(field.stockCrops.wheat??0)>0?'bag':field.crop!=='wheat'?'chooseWheat':field.tank||phase==='ripe'?'harvest':
   field.plantedAt!==null?'grow':phase==='raw'?'plow':'seed';
 }
 const key=step+':'+(field?.id??'')+':'+flourContract.delivered;
 if(panel.dataset.flourOrder===key)return;
 panel.dataset.flourOrder=key;panelBody.replaceChildren();
 if(step==='offer'){
  trialCard('Loja Agrícola','Entregue 8 sacas de farinha com o caminhão. Você recebe R$ 80 ao descarregar as 8 sacas (R$ 10 por saca).','Aceitar pedido',()=>{
   if(flourContract.accept()){if(haul.active)haul.pause();syncOrderButton();save();}
   syncFlourOrder();
  },!trialStops.some(p=>p.kind==='shop'),true);
  lines('A primeira entrega é manual. Depois, você pode gravar e repetir a rota.');
  return;
 }
 if(step==='done'){
  trialCard('Pedido concluído · 8/8','Para repetir a viagem automaticamente, use Salvar e repetir rota no caminhão. Se o botão não aparecer, faça uma viagem completa da moenda à loja.','Abrir caminhão',startHaul,false,true);
  return;
 }
 lines(flourProgress()+'.');
 const toMill=()=>goTrialField(s),toShop=()=>openTrialCounter('shop');
 const steps={
  buy:['Consiga uma moenda','Compre pronta na Loja Agrícola ou economize trocando minério por chapas no Posto de materiais.','Ver como conseguir',beginTrial],
  order:['Aguarde a encomenda','A Loja Agrícola está fabricando sua moenda.','Ver encomenda',toShop],
  pickup:['Retire a moenda','Sua encomenda está pronta na Loja Agrícola.','Ir à loja',toShop],
  install:['Instale a moenda','Escolha um campo e toque em Instalar moenda neste campo.','Abrir meu campo',openOrderField],
  plow:['Are o campo','Escolha Trator · Arar, busque o arado no pátio se necessário e baixe o implemento no campo. Avance pelas faixas.','Abrir campo',()=>openOrderField(field)],
  seed:['Semeie trigo','Escolha Trator · Semear, troque o arado pela semeadeira no pátio e percorra o campo com ela abaixada.','Abrir campo',()=>openOrderField(field)],
  grow:['Espere o trigo amadurecer','O campo avisa quando estiver pronto para colher.','Ver meu campo',()=>openOrderField(field)],
  harvest:['Colha e descarregue o trigo','Use a colheitadeira. Descarregue na doca do campo ou transfira para a carretinha do trator pequeno.','Abrir campo',()=>openOrderField(field)],
  bag:['Ensaque o trigo','Na tela do campo, toque em Ensacar grãos para que a moenda possa usar o trigo.','Abrir campo',()=>openOrderField(field)],
  chooseWheat:['Escolha um campo para trigo','Em Ajudantes, escolha trigo num campo sem cultura em andamento. Você também pode demarcar outro campo.','Abrir campo',()=>openOrderField(field)],
  field:['Demarque um campo','Escolha um terreno livre para começar a plantar trigo.','Demarcar',()=>{closePanel();setMark(true);}],
  cart:['Despeje o trigo na moenda','Leve a carretinha até a moenda. Pare o trator e toque em Despejar na moenda.','Entrar no trator pequeno',()=>startCompact(s.mill.id)],
  grind:['Faça farinha','Toque em Moer 8 de trigo. Cada lote produz 8 sacas de farinha.','Abrir moenda',toMill],
  grinding:['Espere a moenda terminar','As sacas ficam na moenda, prontas para carregar no caminhão.','Ver moenda',toMill],
  load:haul.cargo&&haul.item!=='flour'?['Entregue a carga atual','O caminhão está com '+GOODS[haul.item]+'. Entregue na loja antes de carregar a farinha.','Entrar no caminhão',startHaul]:['Carregue a farinha','Pare junto à moenda ou ao depósito e toque em Carregar farinha.','Entrar no caminhão',startHaul],
  deliver:['Dirija até a Loja Agrícola','Siga o destino Loja no minimapa. Pare junto ao balcão e toque em Entregar farinha.','Entrar no caminhão',startHaul]
 };
 const [title,detail,label,action]=steps[step];
 trialCard(title,detail,label,action,false,true);
}
function showTrial(kind,message=''){

 if(millTrial.update()){millRunning=false;save();}
 const state=millTrial.state(),cfg=MILL_TRIAL,wheat=farm.baggedCrops().wheat??0;
 if(kind==='mill'&&!state.mill)return;
 showPanel(kind==='ferrum'?'Posto de materiais · Entrega de minério':kind==='shop'?'Loja agrícola · Teste':'Moenda · Campo '+state.mill.id);
 panel.dataset.trial=kind;
 if(message){const m=document.createElement('p');m.className='trial-reply';m.setAttribute('role','status');m.textContent=message;panelBody.append(m);}
 lines('Saldo de teste: '+trialMoney(state.cash)+' · Ferro bruto: '+state.ore+' · Chapas: '+state.plates);
 if(kind==='ferrum'){
  lines('Entregue o minério neste balcão. Você recebe as chapas na hora, sem precisar instalar máquinas.');
  trialCard('Trocar ferro por chapas','6 minérios de ferro bruto → 3 chapas de aço','Entregar 6 minérios',()=>trialReply(kind,millTrial.deliver()),state.ore<cfg.orePerOrder,true);
  panelBody.append(button('Ir à Loja agrícola',()=>openTrialCounter('shop')));
 }else if(kind==='shop'){
  if(raptorYard)trialCard('Pátio de veículos','Conheça a SET7 Raptor, mesmo sem desbloquear.','Ver SET7 Raptor',openRaptorYard);
  trialCard('Primeiro pedido de farinha',flourContract.accepted?flourProgress():'Entregue 8 sacas de farinha com o caminhão.',flourContract.accepted?'Ver pedido':'Ver oferta',showFlourOrder,false,true);
  if(ordersOpen())trialCard('Pedidos da loja',shopOrders.active?orderLine():'Entregas com prazo e bônus.',shopOrders.active?'Ver pedido':'Ver pedidos',()=>showShopOrders(),false,true);
  lines('Balcão provisório na madeireira. Os preços e a carga inicial são só para testar.');
  if(state.kit||state.mill){
   lines(state.kit?'Você tem uma moenda. Leve para o campo e toque em Instalar moenda.':'Sua moenda já está instalada no campo '+state.mill.id+'.');
   panelBody.append(button(state.kit?'Levar para meu campo':'Usar minha moenda',()=>goTrialField(state)));
  }else if(state.orderAt!==null){
   const ready=state.orderAt<=world.getClock();
   trialCard('Moenda encomendada',ready?'Está pronta para retirar.':'A loja está fazendo sua moenda.','Retirar moenda',()=>trialReply(kind,millTrial.pickup()),!ready,true);
   if(!ready)trialClock(state.orderAt);
  }else{
   trialCard('Comprar pronta',trialMoney(cfg.retail)+' · Leve agora.','Comprar moenda pronta',()=>trialReply(kind,millTrial.order('retail')),state.cash<cfg.retail);
   trialCard('Encomendar com chapas',trialMoney(cfg.commission)+' + 3 chapas de aço · Retire depois.','Encomendar moenda',()=>trialReply(kind,millTrial.order('commission')),state.cash<cfg.commission||state.plates<cfg.platesPerOrder,true);
   if(state.plates<cfg.platesPerOrder)panelBody.append(button('Ir ao Posto de materiais buscar chapas',()=>openTrialCounter('ferrum')));
  }
  lines('Venda aqui, sem expedição. Trigo ensacado: '+wheat+' · Farinha: '+state.flour);
  const sales=document.createElement('div');sales.className='rows';
  const raw=button('Vender 8 de trigo · R$ 48',()=>trialReply(kind,millTrial.sell('wheat')));
  raw.disabled=wheat<cfg.wheatPerBatch;
  const truck=button('Entregar com o caminhão',startHaul);truck.disabled=!truckPickup()&&!haul?.pose;truck.className='helper-primary';
  lines('No caminhão, por unidade: farinha R$ '+MILL_TRIAL.flourPrice+', fubá R$ '+MILL_TRIAL.cornmealPrice+', óleo R$ '+MILL_TRIAL.oilPrice+'. A venda de trigo continua aqui.');
  sales.append(raw,truck);panelBody.append(sales);
 }else{
  lines('Trigo ensacado: '+wheat+' · Farinha pronta: '+state.flour);
  if(wheat<cfg.wheatPerBatch)lines('Use Ensacar grãos no painel do seu campo para trazer trigo da doca.');
  trialCard('Moer farinha','8 trigo → 8 farinha','Moer 8 de trigo',()=>trialReply(kind,millTrial.startGrind()),wheat<cfg.wheatPerBatch||state.grindAt!==null,true);
  if(state.grindAt!==null)trialClock(state.grindAt);
  const transport=button('Levar farinha no caminhão',startHaul);transport.className='helper-primary';panelBody.append(transport);
  panelBody.append(button('Voltar ao campo',()=>inspect(state.mill.id)),button('Ir à Loja agrícola',()=>openTrialCounter('shop')));
 }
 panelBody.append(button('Ver inventário',()=>trialBag(kind)));
 syncTrialDialog();
}
function displayMill(point){
 if(millView){demolition?.unregister(millDemolitionId);millView.dispose();}
 const i=world.idx(point.x,point.z);world.agroSolids.add(i);
 millView=addTrialMill(scene,point);
 env.refreshAgriculture({x:point.x-1,z:point.z-1,width:3,depth:3});
 if(demolition){millDemolitionId=demolition.nextId("moenda:"+point.x+":"+point.z);demolition.register({id:millDemolitionId,nodes:[millView.root],onDestroy(){world.agroSolids.delete(i);millTrial.returnKit();millRunning=false;}});}
}
function releaseMillForField(id){
 const point=millTrial.state().mill;
 if(point?.id!==id)return;
 world.agroSolids.delete(world.idx(point.x,point.z));
 demolition?.unregister(millDemolitionId);millView?.dispose();millView=null;millTrial.returnKit();
}
function installMill(id){
 const p=farm.get(id);
 if(!p)return;
 const free=q=>farm.check({x:q.x,z:q.z,width:1,depth:1}).ok;
 const point=findMillSpot(p,free),out=millTrial.install(point,free);
 if(!out.ok){
  const error=document.createElement('p');error.className='trial-reply';error.setAttribute('role','status');
  error.textContent=out.reason;panelBody.prepend(error);return;
 }
 displayMill(point);save();showTrial('mill',out.reason);
}
function mountTruckDrive(){
 truckMud=null;
 const land=heavyDriveWorld('truck');
 truckDrive=weightedDrive('truck',haul.pose,(x,z,yaw)=>{fellVehicleTrees('truck',truckDrive?.pose??haul.pose,{x,z,yaw});return canHaulAt(land,x,z,yaw);},
  {forward:6.25,reverse:2.45,wheelbase:1.62,steeringLimit:.62,neutralBrake:17});
 haul.updatePose(truckDrive.pose);
}
function sayTruck(text){truckNotice=text;truckNoticeTime=2.8;uiText(el('operationInfo'),text);}
function startHaul(){
 if(fleetGuard('truck'))return;
 if(isCampaign&&(!campOwned('truck')||!campNearVehicle('truck')))return;
 if(!haul?.ensure()){
  const why=truckPickup()?'Não há espaço livre para o caminhão perto do ponto de carga.':'Instale uma moenda no campo ou monte um depósito para liberar o caminhão.';
  if(panel.open)lines(why);else announce(why);
  return;
 }
 if(mode!=='map'){leave();if(mode!=='map')return;}
 setMark(false);closePanel();storeView();
 truckMesh??=createAgroTruck(scene,{item:()=>haul?.item});
 if(!haul.active)mountTruckDrive();
 enter('truck',SET7_NAMES.truck);
 truckMap.hidden=false;truckLoad.hidden=false;truckDrop.hidden=false;truckRoute.hidden=false;
 truckMesh.render(gradeTractor(haul.pose,'truck'),0,haul.cargo);beginTractorView();truckPulse=0;truckNoticeTime=0;
 refreshTruckGuide();syncTruckCab();
}
const truckMill=()=>isCampaign?campSites?.mill:millTrial.state().mill;
const truckShop=()=>isCampaign?campSites?.market:trialStops.find(p=>p.kind==='shop');
// Na Carreira o caminhão leva a colheita do saco; o nome da carga é o do grão.
const truckStock=k=>isCampaign?campaign.available(farm,k):millTrial.productStock(k);
const GOODS=isCampaign?{flour:'trigo',cornmeal:'milho',oil:'canola'}:TRUCK_GOODS,loadPlace=isCampaign?FIELD_PLACE:MILL_PLACE;
let loadSpot=null;
function showLoadSpot(){
 if(!isCampaign||loadSpot||!campOwned('truck'))return;
 loadSpot=addLoadSpot(scene,campSites.mill);world.agroSolids.add(world.idx(campSites.mill.x,campSites.mill.z));
}
function truckDepots(){
 const out=[];
 for(const [i,m] of logistics?.nodes??[])if(m.type==='depot'){
  const stock=k=>logistics.storageInfo(i)?.stock[k]??0;
  out.push({kind:'depot',id:i,cells:[world.coords(i),world.coords(logistics.outputCell(i,m))],stock,
   take:(n,k)=>stock(k)>=n&&logistics.withdraw(i,k,n,()=>true)===n});
 }
 return out;
}
const depotFlour=()=>truckDepots().reduce((n,d)=>n+d.stock('flour'),0);
// Para onde guiar o caminhão vazio: o ponto com produto mais perto (o do pedido,
// se houver); sem produto, a moenda.
function truckPickup(){
 const p=haul?.pose,mill=truckMill(),all=[...(mill?[{kind:'mill',cells:[mill],stock:truckStock}]:[]),...truckDepots()],wanted=wantedItem();
 const kinds=flourContract.active?['flour']:wanted&&all.some(s=>s.stock(wanted)>0)?[wanted]:Object.keys(TRUCK_GOODS);
 const amount=s=>kinds.reduce((n,k)=>n+s.stock(k),0);
 const here=haul?.pickup;if(here&&amount(here)>0)return {kind:here.kind,...here.cells[0]};
 const far=s=>p?Math.hypot(s.cells[0].x-p.x,s.cells[0].z-p.z):0;
 const s=all.filter(s=>amount(s)>0).sort((a,b)=>far(a)-far(b))[0]??all[0];
 return s?{kind:s.kind,x:s.cells[0].x,z:s.cells[0].z}:null;
}
function refreshTruckGuide(){
 const m=truckPickup(),s=truckShop();
 truckGuidePoint=m;truckGuide=haulRoadGuide(world,m,s);
 renderTruckGuide();
}
function renderTruckGuide(){
 const c=truckMap.getContext('2d'),p=haul?.pose;if(!c||!p||!truckGuide.length)return;
 const a=truckGuide[0],b=truckGuide.at(-1);
 const xmin=Math.min(p.x,...truckGuide.map(v=>v.x)),zmin=Math.min(p.z,...truckGuide.map(v=>v.z));
 const xmax=Math.max(p.x,...truckGuide.map(v=>v.x)),zmax=Math.max(p.z,...truckGuide.map(v=>v.z));
 const scale=Math.min(122/Math.max(20,xmax-xmin),72/Math.max(13,zmax-zmin));
 const x=q=>72+(q.x-(xmin+xmax)*.5)*scale,z=q=>46+(q.z-(zmin+zmax)*.5)*scale;
 c.clearRect(0,0,144,106);
 c.strokeStyle='#d1bb74';c.lineWidth=2;c.beginPath();
 for(const [i,q] of truckGuide.entries()){if(i)c.lineTo(x(q),z(q));else c.moveTo(x(q),z(q));}c.stroke();
 const dot=(q,color)=>{c.fillStyle=color;c.beginPath();c.arc(x(q),z(q),3.7,0,Math.PI*2);c.fill();};
 dot(a,'#b2e082');dot(b,'#ffba65');
 c.save();c.translate(x(p),z(p));c.rotate(-p.yaw);c.fillStyle='#f7f8eb';c.beginPath();c.moveTo(0,6);c.lineTo(-4,-3);c.lineTo(4,-3);c.closePath();c.fill();c.restore();
 c.font='10px system-ui';c.fillStyle='#d7f1be';c.fillText(truckGuidePoint?.kind==='depot'?'● Depósito':isCampaign?'● Campo':'● Moenda',7,98);
 c.fillStyle='#ffcf91';c.fillText('● Loja',99,98);
 if(flourContract.active&&haul.cargo){c.strokeStyle='#ffcf91';c.lineWidth=1.5;c.beginPath();c.arc(x(b),z(b),6,0,Math.PI*2);c.stroke();}
}
function truckAction(kind){
 if(!isTruck()||haul.active)return;
 const wasActive=flourContract.active;
 const r=kind==='load'?haul.load():haul.unload();
 if(r.ok){save();truckMesh.render(gradeTractor(haul.pose,'truck'),0,haul.cargo);}
 const progress=r.ok&&kind==='drop'&&wasActive
  ?flourContract.active?' Pedido: '+flourProgress()+'.':' Primeiro pedido concluído!'
  :'';
 sayTruck(r.reason+progress+orderNote);if(orderNote)truckNoticeTime=6;orderNote='';syncTruckCab();
}
function switchTruckRoute(){
 if(!isTruck())return;
 if(haul.active){
  haul.pause();mountTruckDrive();sayTruck('Rota pausada. Você está dirigindo.');
 }else{
  const out=haul.enable();sayTruck(out.reason);
  if(out.ok)truckDrive=null;
 }
 save();syncTruckCab();
}
function syncTruckCab(){
 if(!isTruck()||!haul?.pose)return;
 const p=haul.pose,shop=truckShop(),pickup=truckPickup(),dest=haul.cargo?shop:pickup,here=haul.pickup,depot=here?.kind==='depot';
 if(!haul.cargo&&(pickup?.x!==truckGuidePoint?.x||pickup?.z!==truckGuidePoint?.z))refreshTruckGuide();
 const goods=GOODS[haul.offer],options=haul.options;
 uiText(truckLoad,'Carregar '+goods);uiText(truckDrop,'Entregar '+GOODS[haul.item]);
 truckItem.hidden=options.length<2;if(options.length>1)uiText(truckItem,'Trocar para '+GOODS[options[(options.indexOf(haul.offer)+1)%options.length]]);
 truckLoad.disabled=haul.active||!haul.canLoad;truckDrop.disabled=haul.active||!haul.canUnload;
 truckRoute.hidden=flourContract.active||!(haul.active||haul.pendingRoute||haul.savedRoute);
 uiText(truckRoute,haul.active?'Pausar rota':haul.pendingRoute?'Salvar e repetir rota':'Retomar rota');
 if(truckNoticeTime>0)return;
 const state=haul.active?haul.status:here&&(here.full?haul.cargo<HAUL_LIMIT&&!(haul.atShop&&haul.cargo):!haul.cargo)?(here.full?(depot?'Pare para carregar no depósito.':'Pare para carregar '+loadPlace.in+'.'):depot?'O depósito ainda não tem produto.':isCampaign?'Colha para ter o que carregar.':'Não há produto pronto na moenda.'):
  haul.atShop?(haul.cargo?'Pare para entregar na loja.':'Você chegou à loja sem carga.'):
  dest?(haul.cargo?'Loja':pickup.kind==='depot'?'Depósito':isCampaign?'Ponto de carga':'Moenda')+' a '+Math.round(Math.hypot(dest.x-p.x,dest.z-p.z))+' células.':'Instale uma moenda ou monte um depósito para carregar.';
 const current=!haul.active&&truckMud?.state?mudStatusText[truckMud.state]:
  flourContract.active&&haul.atShop&&haul.cargo?'Pare junto à loja e toque em Entregar '+GOODS[haul.item]+'.':state;
 uiText(el('operationInfo'),(haul.cargo||haul.active?GOODS[haul.item][0].toUpperCase()+GOODS[haul.item].slice(1):'Caçamba')+': '+haul.cargo+'/'+HAUL_LIMIT+' · '+current+(flourContract.active?' · Pedido: '+flourContract.delivered+'/'+FLOUR_GOAL:shopOrders.active?' · Pedido: '+orderLine():''));
}
function stepTruck(dt,dirs){
 if(!haul?.pose)return;
 let travel=0,spin=0;
 if(haul.active){
  const result=haul.step(dt);travel=result.travel;
  if(result.changed)save();
  if(orderNote){const text='Entrega da rota automática.'+orderNote;orderNote='';if(isTruck())sayTruck(text);else if(mode==='map')announce(text);}
  if(!haul.active){
   if(isTruck()){mountTruckDrive();sayTruck(haul.status);}
   else if(mode==='map'&&haul.status)announce(haul.status);
  }
 }else if(isTruck()&&truckDrive&&!panel.open){
  const {throttle,turn}=vehicleAxes(dirs,drivingTouch.state);
  truckMud=truckTraction.step(truckDrive.pose,dt,throttle,haul.cargo);
  if(truckMud.stop)truckDrive.pose.speed=0;
  travel=truckDrive.update(dt,truckMud.throttle,turn);spin=Math.sign(throttle)*truckMud.spin;
  haul.updatePose(truckDrive.pose);
 }
 truckMesh??=createAgroTruck(scene,{item:()=>haul?.item});truckMesh.render(gradeTractor(haul.pose,'truck'),travel,haul.cargo,spin,!!truckMud?.stop,dt);
 if(!isTruck())return;
 applyTractorCamera(dt);
 truckPulse-=dt;truckNoticeTime-=dt;
 if(truckPulse<=0){truckPulse=.12;syncTruckCab();renderTruckGuide();}
}
function clearParkedCombine(){
 if(!parkedManual)return;
 const old=parkedManual.dock;parkedManual.visual.dispose();parkedManual=null;lastManualCombine=null;
 if(old?.external)env.refreshAgriculture(old);
}
function smallMessage(text){compactNotice=2.3;uiText(el('operationInfo'),text);}
function smallNearest(x,z){
 let chosen=null,best=4;
 for(const p of farm.list()){
  const d=Math.hypot(Math.max(0,p.x-.5-x,x-(p.x+p.width-.5)),Math.max(0,p.z-.5-z,z-(p.z+p.depth-.5)));
  if(d<best){best=d;chosen=p;}
 }
 return chosen;
}
function newCompactDriver(){
 compactDrive=weightedDrive('compact',compactHaul.pose,(x,z,yaw)=>{
  fellVehicleTrees('compact',compactDrive?.pose??compactHaul.pose,{x,z,yaw});
  if(parkedManual&&lastManualCombine){
   const at=compactDrive?.pose??compactHaul.pose,gap=Math.hypot(x-lastManualCombine.x,z-lastManualCombine.z);
   if(gap<1.23||gap<1.37&&gap<Math.hypot(at.x-lastManualCombine.x,at.z-lastManualCombine.z)){compactDriveBlock='combine';return false;}
   if(compactHaul.attached){
    const t=trailerAfterMove({x,z,yaw},compactHaul.trailer);
    const c=lastManualCombine,s=Math.sin(c.yaw),co=Math.cos(c.yaw);
    for(const [u,v,fresh] of [[0,0],[-.67,-.80],[.67,-.80],[-.93,1.27],[.93,1.27],[-.77,-.92,1],[.77,-.92,1],[-.98,.51,1],[.98,.51,1]])
     if(trailerOccupies(t,c.x+u*co+v*s,c.z-u*s+v*co,.05)&&!(fresh&&trailerOccupies(compactHaul.trailer,c.x+u*co+v*s,c.z-u*s+v*co,.05))){compactDriveBlock='combine';return false;}
   }
  }
  let block=compactHaul.driveBlock(x,z,yaw);if(block==='trailer'&&!compactHaul.attached&&!looseSolid('trailer'))block=null;
  block||=compactRack.movementBlock({x,z,yaw},compactHaul.pose);if(block)compactDriveBlock=block;return !block;
 },{forward:3.13,reverse:1.52,wheelbase:.87,steeringLimit:.66,neutralBrake:15,deflect:.55,afterMove(p,d){
  compactHaul.moved(p);
  if(d<0&&!compactRack.attached&&!compactHaul.attached)updateCompactAutoHitch(p);
  if(d>.0001){const q=compactRack.work(farm,p,isSandbox);if(isSandbox)noteFreeWork(q);else{compactDirty||=!!q.changed;if(isCampaign&&q.changed&&!campTractorTaught&&compactRack.attached==='plow'&&!farm.get(p.id)?.cover.includes('0')){endTractorLesson();vehicleQuickNotice('Campo arado com o trator!');}}compactWorkNote=q.reason??'';}
 }});
 compactHaul.moved(compactDrive.pose);
}
function startCompact(id=null){
 if(fleetGuard('compact'))return;
 if(isCampaign&&(!campaign.state().tractor||(!walk||vehicleDistance('compact',compactHaul.pose,walk.x,walk.z)>1.1)))return;
 const p=farm.get(Number.isSafeInteger(id)?id:starterId)??farm.list()[0];
 // Verifica as duas carrocerias e o corredor de saída só na primeira entrega.
 const parked=compactHaul.pose?[]:fleetTargets('compact');
 const clearLane=(a,b)=>{
  const c=Math.cos(a.yaw),s=Math.sin(a.yaw);
  for(const center of [a,b])for(const u of [-.5,0,.5])for(const v of center===a?[-.65,0,.7,1.4]:[-.61,0,.56]){
   const x=center.x+c*u+s*v,z=center.z-s*u+c*v;
   if(parked.some(t=>t.contains(x,z))||fabContains(x,z,.12))return false;
  }
  return true;
 };
 const vacant=(a,b)=>clearLane(a,b)&&!compactRack.movementBlock(a)&&!compactRack.occupies(b.x,b.z)&&[tractorPose,haul?.pose,lastManualCombine,planeState?.ground?planeState:null].every(other=>
  !other||(Math.hypot(a.x-other.x,a.z-other.z)>2.45&&Math.hypot(b.x-other.x,b.z-other.z)>2.43));
 if(!compactHaul.ensure(p,map.spawn,vacant)){
  if(panel.open)lines('Não há espaço livre para estacionar o trator perto da fazenda.');
  else announce('Não há espaço livre para estacionar o trator perto da fazenda.');
  return;
 }
 if(mode!=='map')leave();
 if(mode!=='map')return;
 setMark(false);closePanel();storeView();
 compactMesh??=createCompactRig(scene);
 compactWorkNote='';compactTraction=createMudTraction(mudPatches,'compact');compactMud=null;newCompactDriver();
 enter('compact',SET7_NAMES.compact);
 compactHitch.hidden=compactTip.hidden=compactWork.hidden=compactSwitch.hidden=false;yardGuide.hidden=!compactYard;
 compactAutoHitch.reset();updateCompactAutoHitch(compactHaul.pose,false);
 compactNotice=0;compactPulse=0;compactDriveBlock=null;drawCompact(.04);
 beginTractorView();syncCompact();save();
}
function drawCompact(dt,travel=0,spin=0){
 if(!compactMesh||!compactHaul?.pose)return;
 compactMesh.render(gradeTractor(compactHaul.pose,'compact'),gradeTractor(compactHaul.trailer,null),{dt,travel,slip:spin,stuck:!!compactMud?.stop,cargo:compactHaul.cargo,crop:compactHaul.crop,
  tipping:compactTipTime>0});
 compactTools?.render(compactRack,compactHaul.pose,dt,travel);
}
function compactUnloadTarget(){
 const silo=compactHaul?.trailer&&logistics?receivingSilo(logistics,world,compactHaul.trailer):null;
 // A moenda da Carreira aceita os três grãos; a do Sandbox mói só trigo.
 const mill=()=>compactHaul.cargo&&!isCampaign&&compactHaul.crop!=='wheat'?{ok:false,reason:'Leve '+(compactHaul.crop==='corn'?'o ':'a ')+grain(compactHaul.crop)+' a um silo.'}:compactHaul.millStatus(truckMill());
 if(!silo)return {silo:null,dock:mill()};
 const dock=compactHaul.millStatus(silo);
 if(dock.ok&&!silo.space){
  // Silo cheio não esconde uma moenda que também está ao alcance.
  const other=mill();
  return other.ok?{silo:null,dock:other}:{silo,dock:{ok:false,reason:'O silo está cheio.'}};
 }
 return {silo,dock:dock.ok?{ok:true,reason:silo.space<compactHaul.cargo?'O silo só tem espaço para '+silo.space+'. O resto fica na carretinha.':'Descarregue na moega do silo.'}:dock};
}
function syncCompact(){
 if(!isCompact())return;
 const d=compactHaul.pose,t=compactHaul.trailer,p=smallNearest(t?.x??d.x,t?.z??d.z);
 const {silo,dock}=compactUnloadTarget(),tool=compactRack.status(d,compactHaul.attached);
 const nearCart=!fleetDamage?.broken('trailer')&&!compactHaul.attached&&!compactRack.attached&&t&&Math.hypot(t.x-d.x,t.z-d.z)<2.35;
 uiText(compactHitch,compactHaul.attached?'Desengatar carretinha':
  tool.id?(tool.detach?'Desengatar ':'Engatar ')+IMPLEMENTS[tool.id].name:nearCart?'Engatar carretinha':'Engate do implemento');
 compactHitch.disabled=Math.abs(d.speed)>.24||compactTipTime>0||(!compactHaul.attached&&!tool.ok&&(!nearCart||tool.id));
 compactTip.hidden=compactHaul.cargo===0;compactTip.disabled=!dock.ok||compactTipTime>0;uiText(compactTip,silo?'Descarregar no silo':'Descarregar '+grain(compactHaul.crop));
 compactWork.hidden=!compactRack.attached;compactWork.disabled=Math.abs(d.speed)>.24||compactTipTime>0;
 if(compactRack.attached)uiText(compactWork,(compactRack.lowered?'Levantar ':'Baixar ')+IMPLEMENTS[compactRack.attached].name);
 compactSwitch.hidden=isCampaign||!p;compactSwitch.disabled=Math.abs(d.speed)>.24||compactTipTime>0;uiText(compactSwitch,'Entrar na colheitadeira');
 if(compactNotice<=0){
  const status=compactBlockText[compactDriveBlock]??mudStatusText[compactMud?.state]??(compactRack.attached?
   compactWorkNote||IMPLEMENTS[compactRack.attached].name+(compactRack.lowered?' baixado · avance no campo.':' engatado · baixe no campo.'):
   compactHaul.cargo?dock.reason:compactHaul.attached?'Desengate a carretinha para buscar um implemento.':tool.id&&tool.reason?tool.reason:nearCart?'Alinhe a carretinha.':toolYardNote(compactYard,d));
  uiText(el('operationInfo'),(compactHaul.cargo||compactHaul.attached?(compactHaul.cargo?LOGISTICS_CROPS[compactHaul.crop]:'Carretinha')+': '+compactHaul.cargo+'/'+CART_LIMIT+' · ':'')+(status||'Pronto para engatar.'));
 }
}
function smallHitch(){
 if(fleetDamage?.broken('trailer')&&!compactRack.attached&&!compactRack.status(compactHaul.pose,false).id&&!compactHaul.attached){smallMessage('Carretinha destruída. Repare no menu Veículos.');return;}
 if(!isCompact()||compactTipTime>0)return;
 const p=compactHaul.pose,tool=compactRack.status(p,compactHaul.attached);
 const detached=compactHaul.attached?'trailer':compactRack.attached;
 const r=!compactHaul.attached&&(compactRack.attached||tool.id)?compactRack.hitch(p,false):compactHaul.hitch();
 if(r.ok){if(detached)compactAutoHitch.hold(detached);compactWorkNote='';drawCompact(.04);save();}
 smallMessage(r.reason);syncCompact();
}
function smallWork(){
 if(!isCompact()||compactHaul.attached||compactTipTime>0)return;
 const r=compactRack.toggle(compactHaul.pose);compactWorkNote='';smallMessage(r.reason);syncCompact();
}
function smallTip(){
 if(fleetDamage?.broken('trailer')){smallMessage('Carretinha destruída. Repare no menu Veículos.');return;}
 if(!isCompact()||compactTipTime>0)return;
 const {silo,dock}=compactUnloadTarget();
 if(!dock.ok){smallMessage(dock.reason);syncCompact();return;}
 const out=silo?compactHaul.deposit({returnBags:(crop,n)=>logistics.store(silo.i,crop,n,(_,q)=>q===n)===n},silo,silo.space):compactHaul.deposit(farm,truckMill());
 if(out.ok){compactTipTime=1.25;drivingTouch.reset();keys.clear();save();}
 smallMessage(silo&&out.ok?out.quantity+' de '+grain(compactHaul.crop)+' no silo.'+(compactHaul.cargo?' Restam '+compactHaul.cargo+' na carretinha.':''):out.reason);syncCompact();
}
function switchSmall(){
 if(isCombine()){
  if(drive.unloading>0)return;
  startCompact(drive.id);return;
 }
 if(!isCompact()||compactTipTime>0||Math.abs(compactHaul.pose.speed??0)>.24)return;
 const q=compactHaul.trailer??compactHaul.pose,p=smallNearest(q.x,q.z);
 if(p)startDrive(p.id,'harvest');
}
function unloadCart(){
 if(!isCombine()||drive.releasing||!compactHaul)return;
 if(fleetDamage?.broken('trailer'))return;
 const q=compactHaul.trailer;
 const state=trailerReceiveStatus(farm.get(drive.id),drive.d,q,compactHaul.cargo,drive.unloading,compactHaul.crop);
 if(!state.ok){cartUnload.title=state.reason;return;}
 beginTransfer({centerX:q.x,centerZ:q.z,height:.77+(earth?.height(q.x,q.z)??0)},true);
}
function moveCompact(dt,dirs){
 const {throttle,turn}=vehicleAxes(compactTipTime>0?new Set():dirs,compactTipTime>0?null:drivingTouch.state);
 if(Math.abs(throttle)>.05||Math.abs(compactDrive.pose.speed)>.1)compactDriveBlock=null;
 compactMud=compactTraction.step(compactDrive.pose,dt,compactAutoHitch.driveInput(throttle),compactHaul.attached?compactHaul.cargo:0);
 if(compactMud.stop)compactDrive.pose.speed=0;
 const travel=compactDrive.update(dt,compactMud.throttle,turn);
 compactHaul.moved(compactDrive.pose);updateCompactAutoHitch(compactHaul.pose);drawCompact(dt,travel,Math.sign(throttle)*compactMud.spin);applyTractorCamera(dt);
 compactPulse-=dt;compactNotice-=dt;
 if(compactPulse<=0){compactPulse=.12;syncCompact();}
}
function raptorYardOpen(){
 if(!raptorYard)return;
 if(isCampaign){campLocateVehicle('raptor');return;}
 if(mode!=='map')leave();
 if(mode!=='map')return;
 routeMark=null;setMark(false);closePanel();const p=raptorDeal.owned?raptorDrive.state:raptorYard;
 // Look at the nose, with the camera offset so the grille and driver's side both show.
 const a=p.yaw+.72;
 orbit.enabled=true;orbit.target.set(p.x,.74,p.z);
 camera.position.set(p.x+Math.sin(a)*4.9,2.8,p.z+Math.cos(a)*4.9);
 camera.lookAt(orbit.target);orbit.update();
 announce('SET7 Raptor · Toque em Ver ficha para ver o preço e os requisitos.',['Ver ficha',showRaptorSheet]);
 el('raptorYardAccess').hidden=false;
}
function openRaptorYard(){raptorYardOpen();}
function showRaptorSheet(){
 showPanel(raptorDeal.owned?'SET7 Raptor':'SET7 Raptor · Pátio');
 panel.dataset.raptorSheet='1';
 const bank=millTrial.state(),r=raptorDeal.snapshot(),deal=RAPTOR_DEAL,first=flourContract.delivered===FLOUR_GOAL;
 lines('V6 3.0 biturbo · '+RAPTOR.powerCV+' cv · '+RAPTOR.torqueNm+' Nm',
  'Automático de '+RAPTOR.gears+' marchas · 4x4 liga/desliga · Suspensão de longo curso',
  useRigidRaptor?'No Agro: chassi de 3,05 toneladas, suspensão independente e aderência por pneu (parâmetros de jogo).':
  'No Agro: 0 a 100 km/h em cerca de '+RAPTOR.gameZeroTo100.toFixed(1).replace('.',',')+' s e limite de '+RAPTOR.gameMaxKmh+' km/h (valores de jogo).');
 if(!r.owned){
  inventoryRows([['Primeiro pedido de farinha',first?'Concluído':'Pendente'],['Farinha entregue desde a atualização',r.flour+'/'+deal.flour],
   ['Viagens manuais de '+deal.tripMinimum+' ou mais sacas',r.manualTrips+'/'+deal.manualTrips],['Seu saldo',trialMoney(bank.cash)],['Preço',trialMoney(deal.price)]]);
  const buy=button('Comprar SET7 Raptor',()=>{
   if(!saveLocked&&raptorDeal.purchase(first,millTrial.state().cash,millTrial.spendCash)){save();showRaptorSheet();}
  });
  buy.className='helper-primary';buy.disabled=saveLocked||!raptorDeal.eligible(first,bank.cash);panelBody.append(buy);
  lines('A rota automática rende dinheiro e conta para o total de farinha, mas as três viagens grandes precisam ser manuais.');
 }else{
  const b=button('Entrar na Raptor',startRaptor);b.className='helper-primary';panelBody.append(b);
 }
 panelBody.append(button('Ver no pátio',raptorYardOpen));
}
function raptorSay(note){raptorNotice=2.6;uiText(el('operationInfo'),note);}
async function startRaptor(){
 if(fleetGuard('raptor'))return;
 if(isCampaign&&(!campOwned('raptor')||!campNearVehicle('raptor')))return;
 if(loadingRaptor)return;
 if(!ownsRaptor()||!raptorDrive){openRaptorYard();return;}
 if(mode!=='map')leave();
 if(mode!=='map')return;
 if(useRigidRaptor&&(!raptorDrive.state.rigid||raptorTerrainRevision!==earth.revision)){
  loadingRaptor=true;
  try{
   const api=await import('./raptor-rigidbody-001.js?v=011');
   await api.initRaptorRigid();
   if(mode!=='map')return;
   const {pose,mode:traction}=raptorDrive.snapshot();
   const physical=createPhysicalRaptor(api,pose,traction);
   physical.state.headlights=raptorLights;
   raptorDrive.dispose?.();raptorDrive=physical;raptorTerrainRevision=earth.revision;
  }catch(error){
   console.warn('Física experimental indisponível; usando a Raptor clássica.',error);useRigidRaptor=false;
   if(circuitVisual&&!isSandbox){
    scene.remove(circuitVisual);circuitVisual.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});
    circuitVisual=addRaptorCircuit(scene,raptorCircuit,false);
   }
  }finally{loadingRaptor=false;}
 }
 setMark(false);closePanel();storeView();raptorPulse=raptorNotice=raptorReplan=0;
 raptorHeld.clear();raptorPointers.clear();
 enter('raptor','SET7 Raptor');document.body.dataset.raptorDriving='true';
 for(const b of raptorControls)b.hidden=false;
 raptorRecover.hidden=isSandbox||!raptorDrive.state.rigid;
 raptorMesh.render(raptorDrive.state);beginTractorView();setRaptorScreen();syncRaptorCab();
 if(!useRigidRaptor&&new URLSearchParams(location.search).get('fisica')!=='classica')raptorSay('Física nova indisponível neste navegador.');
 else raptorSay('Suba os pedais. Freio no topo após parar: ré.');
}
function loopCourse(){return demolition?.isDestroyed('circuito:loop')?null:raptorCircuit;}
function createPhysicalRaptor(api,pose,traction){
 return api.createRaptorRigid(raptorLand,pose,traction,loopCourse()?raptorSteelDeck(loopCourse(),true):null);
}
function switchRaptorMode(){
 if(!isRaptor())return;
 const s=raptorDrive.state,next=s.mode==='2H'?'4H':'2H',out=raptorDrive.select(next);
 if(!out.ok)raptorSay(out.reason);
 else{raptorSay(next==='4H'?'4x4 ligado.':'4x4 desligado · tração traseira.');raptorReplan=0;refreshRaptorRoute();save();}
 syncRaptorCab();
}
function toggleRaptorLights(){
 if(!isRaptor())return;
 raptorLights=!raptorLights;raptorDrive.state.headlights=raptorLights;
 raptorMesh.render(raptorDrive.state);syncRaptorCab();save();
}
function raptorGoal(key){
 const goal={
  rocks:['Pista de pedras',raptorTrail?.rockEntry],
  ford:['Travessia rasa do rio',raptorTrail?.ford?.entry],
  circuit:['Circuito off-road',raptorCircuit?.entry],
  loop:['Entrada do looping',raptorLoopRunup(loopCourse())],
  farm:['Meu campo',isCampaign?campaignPoint('field'):null],shop:['Concessionária Verts',campSites?.shop]
 }[key];
 return goal?.[1]?{key,title:goal[0],point:goal[1]}:null;
}
function setRaptorDestination(key){
 const selected=raptorGoal(key);
 raptorNav=selected?{...selected,route:[],progress:0,arrived:false}:null;
 // Confirm a choice first. Route calculation or WebGL failures must not leave a dead button.
 closePanel();raptorReplan=0;
 raptorGpsHUD.hidden=!raptorNav;
 if(raptorNav)uiText(raptorGpsText,'Calculando: '+raptorNav.title);
 if(isRaptor())raptorSay(raptorNav?'Destino: '+raptorNav.title:'Destino limpo.');
 refreshRaptorRoute();setRaptorScreen();syncRaptorCab();save();
}
function openRaptorDestinations(){
 if(!isRaptor())return;
 showPanel('Destino da Raptor');
 lines('Escolha um destino. A linha azul aparece na multimídia da cabine e no mapa da tela.');
 const list=document.createElement('div');list.className='vehicle-list';panelBody.append(list);
 if(isCampaign){
  vehicleCard(list,'Meu campo','Volte para a lavoura.',()=>setRaptorDestination('farm'));
  vehicleCard(list,'Concessionária Verts','Trace o caminho até a concessionária.',()=>setRaptorDestination('shop'));
 }
 if(raptorTrail.rockEntry)vehicleCard(list,'Pista de pedras','Passe sobre obstáculos de um lado de cada vez.',()=>setRaptorDestination('rocks'));
 if(raptorTrail.ford)vehicleCard(list,'Travessia rasa do rio','Chegue até a margem e use o 4x4.',()=>setRaptorDestination('ford'));
 if(raptorCircuit)vehicleCard(list,'Circuito off-road','Saltos, pedras, costelas, inclinação lateral e looping de aço.',()=>setRaptorDestination('circuit'));
 if(loopCourse()?.path)vehicleCard(list,'Entrada do looping','Alinhe com as setas antes de acelerar. Frear no alto pode derrubar a Raptor.',()=>setRaptorDestination('loop'));
 panelBody.append(button('Limpar destino',()=>setRaptorDestination(null)));
}
function remainingRaptorRoute(){
 if(!raptorNav?.route.length)return [];
 const s=raptorDrive.state,r=raptorNav.route;
 const p=routeProgress(r,s,Math.max(0,raptorNav.progress-3),raptorNav.progress+16);
 raptorNav.progress=Math.max(raptorNav.progress,p.index);
 return r.slice(Math.max(0,raptorNav.progress-1));
}
function refreshRaptorRoute(){
 const selected=raptorNav;
 if(!selected||!raptorDrive){raptorRouteVisual?.show([],null);return;}
 const s=raptorDrive.state,entry=selected.point;
 selected.arrived=Math.hypot(entry.x-s.x,entry.z-s.z)<2.65;
 if(selected.arrived){selected.route=[];selected.progress=0;raptorRouteVisual?.show([],entry);return;}
 // Path to the entrance only; a GPS destination is not an instruction to run the entire lap.
 try {
  selected.route=planRaptorRoute(world,raptorLand,{x:s.x,z:s.z},entry,s.mode!=='2H');
 }catch(e){console.warn('Não foi possível calcular a rota da Raptor.',e);selected.route=[];}
 selected.progress=0;raptorReplan=1.4;raptorRouteVisual?.show(selected.route,entry);
}
function setRaptorScreen(){
 if(!raptorDrive)return;
 const s=raptorDrive.state,nav=raptorNav,r=nav?.arrived?[]:remainingRaptorRoute();
 raptorGpsHUD.hidden=!nav;
 const gfx={world,route:r,pose:s,title:nav?.title,target:nav?.point??null,kph:raptorKmh(s.speed),allWheel:s.mode!=='2H',arrived:nav?.arrived};
 if(nav){
  const ctx=raptorGpsCanvas.getContext('2d');if(ctx)drawRaptorScreen(ctx,raptorGpsCanvas.width,raptorGpsCanvas.height,gfx);
  const distance=Math.round(Math.hypot(nav.point.x-s.x,nav.point.z-s.z));
  uiText(raptorGpsText,nav.arrived?'Chegou: '+nav.title:r.length?nav.title+' · '+distance+' células':'Destino: '+nav.title+' · sem rota livre');
 }
 raptorMesh?.drawGPS(gfx);
}
function syncRaptorCab(){
 if(!isRaptor())return;
 const s=raptorDrive.state,on=s.mode!=='2H';
 uiText(raptorTraction,'4x4: '+(on?'ligado':'desligado'));raptorTraction.setAttribute('aria-pressed',String(on));
 uiText(raptorHeadlights,raptorLights?'Faróis ligados':'Faróis desligados');raptorHeadlights.setAttribute('aria-pressed',String(raptorLights));
 raptorHandbrake.setAttribute('aria-pressed',String(raptorPressed('handbrake')));
 if(raptorNotice>0)return;
 const details=s.note||(on?'4x4':'Tração traseira');
 uiText(el('operationInfo'),Math.round(raptorKmh(s.speed))+' km/h · '+s.gear+' · '+details+(raptorNav?.arrived?' · Chegou ao destino':''));
}
function bindRaptorHold(btn,name){
 btn.addEventListener('pointerdown',e=>{
  if(!isRaptor()||raptorPointers.has(name))return;
  if(e.button!==0&&e.pointerType!=='touch')return;
  e.preventDefault();raptorPointers.set(name,e.pointerId);btn.setPointerCapture?.(e.pointerId);syncRaptorCab();
 });
 function up(e){if(raptorPointers.get(name)===e.pointerId){raptorPointers.delete(name);syncRaptorCab();}}
 for(const type of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(type,up);
 btn.addEventListener('keydown',e=>{if(e.key==='Enter'&&isRaptor()){raptorHeld.add(name);e.preventDefault();}});
 btn.addEventListener('keyup',e=>{if(e.key==='Enter')raptorHeld.delete(name);});
}
function moveRaptor(dt,dirs){
 const touch=drivingTouch.state;
 const {turn}=vehicleAxes(dirs,touch);
 const gas=touch.throttleHeld?touch.throttle:Number(dirs.has('up'));
 const handbrake=raptorPressed('handbrake'),current=raptorDrive.state;
 const {throttle,brake,reverse}=raptorPedals.sample(dt,{gas,brake:Math.max(touch.brake,Number(dirs.has('down')||raptorPressed('brake'))),speed:current.speed,grounded:!current.airborne&&!current.recovering&&(current.rigid?.up??1)>.45,handbrake});
 drivingTouch.showReverse(reverse);
 if(isSandbox&&!current.airborne&&!current.recovering&&current.loopAngle==null&&!brake&&(Math.abs(throttle)>.01||Math.abs(current.speed)>.06)){
  const d=Math.sign(Math.abs(current.speed)>.12?current.speed:throttle)*Math.min(.55,Math.max(.025,Math.abs(current.speed)*dt));
  fellVehicleTrees('raptor',current,{x:current.x+Math.sin(current.yaw)*d,z:current.z+Math.cos(current.yaw)*d,yaw:current.yaw+d*Math.tan(current.steer??0)/2.7});
 }
 const s=raptorDrive.step(dt,throttle,turn,{brake,handbrake,headlights:raptorLights});
 raptorMesh.render(s,s.travel);if(!s.airborne&&!s.recovering&&s.loopAngle==null)raptorDirt?.emit(s,dt,throttle);applyTractorCamera(dt);
 raptorReplan-=dt;
 if(raptorNav&&raptorReplan<=0){
  const near=Math.hypot(raptorNav.point.x-s.x,raptorNav.point.z-s.z)<2.65;
  if(near&&!raptorNav.arrived||!raptorNav.arrived&&routeProgress(remainingRaptorRoute(),s).distance>6)refreshRaptorRoute();else raptorReplan=1.4;
 }
 raptorNotice-=dt;raptorPulse-=dt;if(raptorPulse<=0){
  raptorPulse=.10;syncRaptorCab();if(raptorNav||tractorCam?.first)setRaptorScreen();
 }
}
function vehicleCard(list,name,detail,action=null){
 const card=button('',action);card.className='vehicle-card';card.disabled=!action;
 const title=document.createElement('strong'),text=document.createElement('small');
 title.textContent=name;text.textContent=detail;
 card.append(title,text);list.append(card);
}
function vehicleGroup(title){
 const head=document.createElement('h3'),list=document.createElement('div');head.className='panel-group';head.textContent=title;list.className='vehicle-list';
 panelBody.append(head,list);return list;
}
function vehicleScreen(title,description){
 showPanel(title);panel.dataset.vehicles='';
 lines(description);
 const list=document.createElement('div');list.className='vehicle-list';panelBody.append(list);return list;
}
function chooseCombineField(){
 if(combineTransit&&lastManualCombine&&farm.get(lastManualCombine.id)){startDrive(lastManualCombine.id,'harvest');return;}
 const fields=farm.list();
 if(fields.length===1){startDrive(fields[0].id,'harvest');return;}
 const list=vehicleScreen(SET7_NAMES.combine,'Em qual campo você quer entrar na colheitadeira?');
 for(const p of fields){
  const state=p.tank?'Grãos no tanque':FIELD_LOOKUP[farm.stage(p)].label;
  vehicleCard(list,'Campo '+p.id,cropName(p)+' · '+state,()=>startDrive(p.id,'harvest'));
 }
 panelBody.append(button('Voltar aos veículos',showVehicles));
}
const vehicleName=uid=>{const id=kindOf(uid);return SET7_NAMES[id]??campAux[id]?.spec.name??CAMP_FLEET[id]?.name??id;};
function vehiclePose(id){
 if(id.includes?.('#'))return id.startsWith('trailer#')?spares?.get(id.slice(8))?.state.trailer:spares?.get(id)?.pose;
 if(id==='compact')return compactHaul?.pose;
 if(id==='combine')return lastManualCombine??combinePark;
 return campVehiclePose(id);
}
// Validate real free space, including the full vehicle and anything
// attached to it. No tree is felled, no collision is disabled for recovery.
function recoveryClear(id,q,others){
 const carrying=fabTractor(id)&&!!campAux[id]?.tool;
 if(carrying&&!fabSpace(pinAt(q,undefined,campAux[id].visual.hitchBack),campAux[id].tool,false,false,campAux[id]))return false;
 const [w,nose,tail]=VEHICLE_BODY[id]??[.68,1,1.1],h=earth.height(q.x,q.z);
 if(!Number.isFinite(h)||world.idx(Math.round(q.x),Math.round(q.z))<0)return false;
 const kits=fabKits();
 const free=(x,z)=>!fabPool?.parkedAt(x,z,.12)&&!spareBodies().some(([k,p])=>vehicleCovers(k,p,x,z,.12))&&!kits.some(v=>v.fab.parkedAt(x,z,.12)||!(carrying&&v.id===id)&&v.fab.attachedAt(x,z,.12))&&canWalk(x,z)&&!(riverTrial?.depth(x,z)>.09)&&Math.abs(earth.height(x,z)-h)<(id==='plane'?.22:.34)&&!others.some(t=>t.contains(x,z));
 const box=(p,width,front,back,plane=false)=>{
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw),nx=Math.ceil(2*width/.32),nz=Math.ceil((front+back)/.32);
  for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){
   const u=-width+2*width*i/nx,v=-back+(front+back)*j/nz;
   const x=p.x+u*c+v*s,z=p.z-u*s+v*c;
   if(plane&&!vehicleCovers('plane',p,x,z,.19))continue;
   if(!free(x,z))return false;
  }
  return true;
 };
 if(!box(q,id==='plane'?3.2:w+.10,id==='tractor'&&earth.mounted?2.25:nose+.10,tail+.10,id==='plane'))return false;
 if(id==='backhoe'&&!backhoeTerrainPassable(q,earth.height))return false;
 if(id==='meca'&&!mecaClear(q))return false;
 if(id==='truck'&&!canHaulAt(heavyDriveWorld('truck'),q.x,q.z,q.yaw))return false;
 if(id==='compact'){const land=heavyDriveWorld('compact');if(!compactClear(land,q))return false;
  if(compactHaul.attached){const trailer=parkedTrailerBehind(q);if(!box(trailer,.63,.98,.80)||!compactClear(land,trailer,true))return false;}
 }
 const rack=id==='compact'?compactRack:id==='tractor'?largeRack:null;
 if(rack?.attached){
  const pin=rack.getPos(rack.attached,q);
  if(!pin||!box(pin,1.65,1.0,1.1))return false;
 }
 return true;
}
// Keep the reset on open ground outside the Verts fence.
function mecaVertsResetPose(){
 const others=fleetTargets('meca'),site=verts?.site;
 const roofFree=p=>!verts?.yard(p.x,p.z,2.35);
 const clear=p=>{
  if(!roofFree(p)||!recoveryClear('meca',p,others)||farm.contains(world.idx(Math.round(p.x),Math.round(p.z))))return false;
  const c=Math.cos(p.yaw),n=Math.sin(p.yaw);
  // A single free pose isn't sufficient: a narrow pocket can still trap a
  // walker. Validate forward/reverse and in-place turn room.
  for(const d of [-2.4,-1.6,-.8,.8,1.6,2.4]){
   const q={x:p.x+n*d,z:p.z+c*d,yaw:p.yaw};
   if(!roofFree(q)||!recoveryClear('meca',q,others)||farm.contains(world.idx(Math.round(q.x),Math.round(q.z))))return false;
  }
  for(const a of [-Math.PI/4,Math.PI/4]){
   if(!recoveryClear('meca',{...p,yaw:p.yaw+a},others))return false;
  }
  return true;
 };
 if(site){
  const anchor={x:site.x-3,z:site.end+4,yaw:Math.PI/2};
  const q=recoveryPose(anchor,clear,{step:1,radius:26,minDistance:0});
  if(q)return {pose:q,nearVerts:true};
 }
 // The farm remains a fallback if the road is occupied.
 const anchor={x:map.spawn.x,z:map.spawn.z,yaw:0};
 const q=recoveryPose(anchor,clear,{step:1,radius:36,minDistance:0});
 return q?{pose:q,nearVerts:false}:null;
}
function resetMecaAtVerts(){
 const v=aux;
 if(!isSandbox||saveLocked||v?.id!=='meca'||mode!=='meca')return false;
 if(v.grip.held){vehicleQuickNotice('Solte a carga da garra antes de resetar o MECA.');return false;}
 const dest=mecaVertsResetPose();
 if(!dest){vehicleQuickNotice('Nenhum espaço livre encontrado perto da Verts ou do início. Nada foi movido.');return false;}
 drivingTouch.reset();mecaLeft.reset();mecaRight.reset();keys.clear();
 if(towing.cable)releaseTow();
 v.grip.vortex.cancel();v.grip.ether.cancel();v.grip.saw.stop(true);v.visual.saw.chips(null,1);
 v.controller.stop();v.controller.relocate(dest.pose);v.pose=v.controller.pose;
 drawAux(v,0,0);syncMeca();applyTractorCamera(.016,true);setQuickMenu(false);
 const ok=save();vehicleQuickNotice((dest.nearVerts?'MECA reposicionado junto à Verts.':'MECA reposicionado em um pátio livre inicial.')+(ok?'':' Não foi possível gravar o save.'));
 return true;
}
function recoverActiveVehicle(){
 if(aux?.id==='meca')return resetMecaAtVerts();
 if(aux?.fab?.busy){vehicleQuickNotice('Aguarde o engate terminar.');return;}
 if(!isSandbox||mode==='map'||mode==='walk'||saveLocked)return;
 const id=mode==='drive'?'tractor':mode,p=mode==='plane'?planeState:tractorState();if(!p)return;
 drivingTouch.reset();loaderTouch.reset();resetExcInputs();resetFlightTouch();keys.clear();loaderKeys.clear();raptorHeld.clear();raptorPointers.clear();
 const omit=new Set([id]);
 if(id==='compact'){if(compactHaul.attached)omit.add('trailer');if(compactRack?.attached)omit.add('small:'+compactRack.attached);}
 if(id==='tractor'){if(earth.mounted)omit.add('loader');if(largeRack?.attached)omit.add('big:'+largeRack.attached);}
 const others=fleetTargets().filter(t=>!omit.has(t.id));
 const clear=q=>recoveryClear(id,q,others)&&(id!=='bucketwheel'||wheelReach(q,WHEEL_PARK));
 const q=recoveryPose(p,clear)??recoveryPose(p,clear,{step:1,radius:36,minDistance:18});
 if(!q){exitNotice='Não encontrei espaço seguro nas proximidades. Nada foi movido.';exitNoticeUntil=last+4000;uiText(el('operationInfo'),exitNotice);return;}
 const next={...q,speed:0,steer:0};
 if(towing.cable)releaseTow();
 if(aux){
  const v=aux;v.controller?.stop?.();v.down=false;
  if(v.controller?.relocate){if(!v.controller.relocate(next))return;v.pose=v.controller.pose;}
  else Object.assign(v.pose,next);
  if(id==='backhoe'){v.joints={...BACKHOE_PARK};v.legTarget=0;v.credit=0;v.parking=false;if(v.station==='rear')deployBackhoe(v);syncBackhoe();}
  if(id==='mineHauler'){v.process.stop();syncMineHauler();}
  if(id==='bucketwheel'){v.arm={...WHEEL_PARK};v.process.stop();syncBucketWheel();}
  if(id==='excavator'){v.arm=excavatorArm(PARK);v.goal=null;v.digCredit=0;syncExc();}
  if(id==='grader'){v.pass=v.engage=0;v.gradePrev={...next};}
  if(fabTractor(id))v.fab?.straighten();
  drawAux(v,0,0);
 }else if(isRaptor()){
  if(raptorDrive.relocate)raptorDrive.relocate(next);
  else raptorDrive=createRaptorDrive(bikeLand??raptorLand,next,raptorDrive.state.mode);
  raptorDrive.state.headlights=raptorLights;raptorMesh.render(raptorDrive.state);refreshRaptorRoute();setRaptorScreen();
 }else if(isCompact()){
  const pose=compactDrive.pose;if(!compactHaul.relocate(next))return;Object.assign(pose,next);compactHaul.moved(pose);
  compactRack?.raise();drawCompact(.016);
 }else if(isTruck()){
  if(haul.active)haul.pause();haul.tow(next);mountTruckDrive();truckMesh.render(gradeTractor(haul.pose,'truck'),0,haul.cargo);
 }else if(mode==='plane'){
  Object.assign(planeState,next,{y:planeFloor(q.x,q.z),power:0,pitch:0,bank:0,ground:true,recovery:0,assist:null});planeSpraying=false;planeMesh.render(planeState,0,false,planeState.y);applyPlaneCamera(.016,true);
 }else if(drive){drive.d.relocate(next);drive.initialized=false;drive.pending=false;drive.unloading=0;drive.unloadTo=null;syncDrive(farm.get(drive.id),0);}
 else if(tractorDrive){Object.assign(tractorDrive.pose,next);if(earth.mounted)tractor.configureLoader({arm:-.28,tilt:-.21});largeRack?.raise();tractor.render(gradeTractor(tractorDrive.pose));largeTools?.render(largeRack,tractorDrive.pose,.1);}
 else return;
 if(mode!=='plane')applyTractorCamera(.016,true);
 save();exitNotice='Veículo recuperado em espaço livre próximo.';exitNoticeUntil=last+4000;uiText(el('operationInfo'),exitNotice);
}
function moveParkedVehicle(id,q){
 const p={x:q.x,z:q.z,yaw:q.yaw,speed:0,steer:0};
 if(campAux[id]){const v=campAux[id];v.controller?.dispose?.();v.controller=null;v.pose=p;v.down=false;drawAux(v,0,0);}
 else if(id==='tractor'){tractorPose=p;tractor.render(gradeTractor(p));largeTools?.render(largeRack,p,.1);}
 else if(id==='compact'){compactHaul.moved(p);drawCompact(.016);}
 else if(id==='truck'){if(!haul.tow(p))return false;truckMesh?.render(gradeTractor(p,null),0,haul.cargo);}
 else if(id==='raptor'){
  const traction=raptorDrive.state.mode;raptorDrive.dispose?.();raptorDrive=createRaptorDrive(bikeLand??raptorLand,p,traction);raptorTerrainRevision=-1;
  raptorDrive.state.headlights=raptorLights;raptorMesh.render(raptorDrive.state);refreshRaptorRoute();setRaptorScreen();
 }else if(id==='plane'){
  Object.assign(planeState,p,{y:planeFloor(p.x,p.z),power:0,pitch:0,bank:0,ground:true,recovery:0,assist:null});planeMesh.render(planeState,0,false,planeState.y);
 }else if(id==='combine'){
  const old=lastManualCombine??combinePark,field=farm.get(old?.id);if(!field)return false;
  if(!parkedManual)return false;
  combineTransit=true;lastManualCombine={...p,id:old.id};combinePark=null;
  parkedManual.visual.render({...gradeTractor(lastManualCombine,'combine'),down:false,load:field.tank/harvestTankCapacity(field)});
 }else return false;
 return true;
}
function setupVerts(saved){
 const positions=[...(saved?.verts?[]:[
  ...Object.values(saved?.fleetPos??{}),saved?.walker,saved?.lastManualCombine,saved?.tractorPose,
  saved?.compact?.pose,saved?.compact?.trailer,saved?.haul?.pose,saved?.raptor,saved?.airplane,
  ...['medium','q4','boreal','brasa','old'].flatMap(id=>['plow','seed','fertilizer'].map(k=>saved?.fleetPos?.[id]?.[k]))
 ]),compactYard,largeYard,earth.stand,raptorYard,campHome,campSites?.mill,...trialStops].filter(Boolean);
 const site=findVerts(world,(i,x,z)=>world.waterAt(i)||world.land[i]!=null||world.grid[i]||
  world.publicRoads.buildings[i]||world.protectedCells.has(i)||farm.contains(i)||logistics.exists(i)||
  earth.hasGround(x,z)||env.agricultureBlocked(i,x,z)||world.agroSolids.has(i)||
  onAirstrip(airstrip,x,z)||onAirstrip(saved?.airstrip,x,z)||circuitAt(raptorCircuit,x,z).track||
  (riverTrial?.depth(x,z)??0)>.055||sandboxRoads?.strength(x,z)>.12||
  positions.some(p=>Math.hypot(x-p.x,z-p.z)<3)||raptorTrail?.rocks.some(p=>Math.hypot(x-p.x,z-p.z)<p.r+1),saved?.verts);
 if(!site)return;
 verts=buildVerts(scene,site);
 if(campSites)campSites={...campSites,shop:verts.shop};
 const {x,z,end}=site;
 const path=[];
 for(let j=z+24;j<end;j++){
  for(let i=x-5;i<=x-1;i++)world.publicRoads.mask[world.idx(i,j)]=world.publicRoads.clear[world.idx(i,j)]=1;
  path.push(world.idx(x-3,j));
 }
 const roads=world.publicRoads;
 for(let j=end;roads.mask[world.idx(x-3,j)]&&!roads.spine.includes(world.idx(x-3,j));j++)path.push(world.idx(x-3,j));
 roads.spine=[...roads.spine,...path];
 env.refreshAgriculture({x:x-16,z:z-1,width:33,depth:end-z+2});
}
function viewVerts(){
 closePanel();
 const {x,z}=verts.site;
 orbit.enabled=true;orbit.target.set(x,1,z+12.2);
 camera.position.set(x-16,11.7,z+35);camera.lookAt(orbit.target);orbit.update();
}
function inspectVerts(){
 const id=verts.nearest(walk.x,walk.z);
 if(isCampaign&&!id){campaignShop();return;}
 showPanel(id?(implementNames[id]??vehicleName(id)):'Concessionária Verts');
 if(id==='trailer')lines('A carretinha acompanha o trator pequeno SET7. Leva até '+CART_LIMIT+' unidades de grãos.');
 else if(implementNames[id]){
  lines((isCampaign?'Preço: '+trialMoney(vertsPrice(id))+' · '+unitsNote(id):'')+IMPLEMENT_SHOP[id].help);
 }else if(id){
  const price=CAMP_FLEET[id]?.price??(id==='compact'?FIRST_TRACTOR_PRICE:FIRST_COMBINE_PRICE);
  lines((isCampaign?'Preço: '+trialMoney(price):'Exposição · Sandbox')+' · '+(CAMP_FLEET[id]?.help??(id==='compact'?'Inclui a carretinha.':'Plataformas de cereais e milho.')));
 }else lines('Explore as máquinas em exposição. As compras com o dinheiro da safra ficam na Carreira.');
 if(isCampaign)panelBody.append(button('Ver opções de compra',()=>CAMP_FLEET[id]||implementNames[id]?campaignCatalog('',id):campaignShop()));
 else panelBody.append(button('Veículos do Sandbox',showVehicles));
}
function showVehicles(){
 if(isCampaign){campaignVehicles();return;}
 showPanel('Veículos');panel.dataset.vehicles='';lines('Escolha um veículo para entrar.');
 const readyTruck=!!(haul?.pose||truckPickup()),hasFields=farm.list().length>0;
 const auxCard=(list,id)=>{if(campAux[id])vehicleCard(list,CAMP_FLEET[id].name,CAMP_FLEET[id].help,()=>startAux(id));};
 if(verts||fleetDamage){
  const care=vehicleGroup('Concessionária e manutenção');
  if(verts)vehicleCard(care,'Verts','Ver máquinas em exposição no mapa.',viewVerts);
  if(fleetDamage)vehicleCard(care,'Reparar máquinas e implementos','Recupere o que foi danificado.',repairFleet);
 }
 const crop=vehicleGroup('Lavoura');
 vehicleCard(crop,SET7_NAMES.compact,'Trabalhe no campo ou leve grãos com a carretinha.',()=>startCompact());
 auxCard(crop,'medium');
 vehicleCard(crop,SET7_NAMES.tractor,isSandbox?'Engate o arado e prepare qualquer solo livre.':'A pá removível fica no pátio. Veja Terraplanagem.',startTractor);
 auxCard(crop,'tracked');
 auxCard(crop,'boreal');auxCard(crop,'q4');auxCard(crop,'brasa');
 vehicleCard(crop,SET7_NAMES.combine,hasFields?'Colha e descarregue os grãos.':'Demarque um campo para usar a colheitadeira.',hasFields?chooseCombineField:null);
 vehicleCard(crop,SET7_NAMES.plane,planeMesh?'Decole da pista e adube a lavoura.':'Não há pista disponível nesta partida.',planeMesh?startPlane:null);
 if(['excavator','bucketwheel','mineHauler','backhoe','grader','meca'].some(id=>campAux[id])){
  const works=vehicleGroup('Obras e máquinas pesadas');
  if(isSandbox&&campAux.mineHauler)vehicleCard(works,MINE_HAULER.name,'Caminhão minerador · coleta de terra deslocada · caçamba basculante.',()=>startAux('mineHauler'));
  if(isSandbox&&campAux.bucketwheel)vehicleCard(works,WHEEL_MACHINE.name,'Roda de caçambas · mineração contínua · esteira de descarte traseiro.',()=>startAux('bucketwheel'));
  if(campAux.excavator)vehicleCard(works,EXCAVATOR.name,'Lança, giro da cabine e concha de escavação.',()=>startAux('excavator'));
  if(campAux.backhoe)vehicleCard(works,BACKHOE.name,'Duas conchas · direção e estabilizadores hidráulicos.',()=>startAux('backhoe'));
  if(campAux.grader)vehicleCard(works,GRADER.name,'Lâmina de corte e aterro.',()=>startAux('grader'));
  if(campAux.meca)vehicleCard(works,MECA.name,'Caminhada bípede, superpulo hidráulico e engates para garra e serra.',()=>startAux('meca'));
 }
 const road=vehicleGroup('Transporte e trilha');
 vehicleCard(road,SET7_NAMES.truck,readyTruck?(isCampaign?'Carregue a colheita e faça entregas.':'Carregue farinha, fubá ou óleo e faça entregas.'):'Disponível depois de instalar uma moenda ou montar um depósito.',readyTruck?startHaul:null);
 auxCard(road,'utv');auxCard(road,'bike');if(campAux.bicycle)vehicleCard(road,BICYCLE.name,BICYCLE.help,()=>startAux('bicycle'));
 if(raptorYard)vehicleCard(road,'SET7 Raptor',raptorDeal.owned?'Picape da fazenda · GPS e 4x4.':'Em exposição na Loja Agrícola. Veja como desbloquear.',raptorDeal.owned?startRaptor:openRaptorYard);
 if(!compactYard&&!largeYard&&!earth?.stand&&!raptorCircuit&&!mudPatches.length)return;
 const places=vehicleGroup('Pátios e locais'),fromMap=open=>()=>{if(mode==='walk')leave();open();};
 if(compactYard)places.append(button('Pátio do trator pequeno',fromMap(()=>showToolsYard(compactYard))));
 if(largeYard)places.append(button('Pátio do trator grande',fromMap(()=>showToolsYard(largeYard))));
 if(earth?.stand)places.append(button('Terraplanagem e pá carregadeira',fromMap(showEarthMenu)));
 if(raptorCircuit)places.append(button('Ver circuito off-road',()=>{
  setRaptorDestination('circuit');
  const center=circuitToWorld(raptorCircuit,12,23);
  if(mode!=='map'){leave();if(mode!=='map')return;}
  closePanel();viewAt(center.x,center.z,46);announce('Circuito da Raptor · linha azul até a entrada. Rampas, costela e trecho inclinado.');
 }));
 if(mudPatches.length)places.append(button('Mostrar lama perto da fazenda',()=>{
  const p=mudPatches[0];if(mode!=='map'){leave();if(mode!=='map')return;}
  closePanel();viewAt(p.x,p.z,8);
  announce('Trecho de lama · Passe pela parte seca ou volte de ré se atolar.');
 }));
}
function bind(){
 el('construction').onclick=openLogisticsBuild;el('logisticsConfirm').onclick=commitLogistics;
 el('logisticsRotate').onclick=turnLogistics;
 el('logisticsMirror').onclick=()=>{buildFlip=!buildFlip;drawLogisticsDraft();};
 el('logisticsCancel').onclick=endLogisticsBuild;el('logisticsSelect').onclick=openLogisticsBuild;
 el('mapNoticeClose').onclick=hideNotice;quickMenu.hidden=false;quickMenu.onclick=toggleQuickMenu;setQuickMenu(false);
 el('careerAction').onclick=el('careerFocus').onclick=careerAction;el('careerCrop').onclick=()=>{if(walk&&careerHint?.pick&&!panel.open)campaignCropMenu();};el('boardVehicle').onclick=boardNearbyVehicle;el('serviceClose').onclick=closeService;el('serviceMain').onclick=finishService;window.addEventListener('keyup',e=>{if(washing&&['KeyE','Enter','Space'].includes(e.code))washing.key=false;if(servicing&&['KeyE','Enter','Space'].includes(e.code)&&servicing.pointer===null)serviceRelease();});el('vertsBuy').onclick=buyOffer;el('vertsSkip').onclick=()=>{offerDismissed=offerId;syncVertsOffer();};el('readNote').onclick=readNote;el('orderClose').onclick=closeBoard;el('keepClose').onclick=closeKeep;for(const id of KEEP_ITEMS)keepButton(id).onclick=()=>holdItem(id);el('orderPrev').onclick=()=>stepBoard(-1);el('orderNext').onclick=()=>stepBoard(1);el('orderMain').onclick=boardAction;el('orderDrop').onclick=dropOrder;el('quickDetach').onclick=()=>quickDetach();el('quickDetachLoader').onclick=()=>quickDetach(1);
 const canvas=renderer.domElement,taps=new Map();
 const mapTouch=bindMapTouch(canvas,{active:()=>mode==='map'&&orbit.enabled&&!panel.open&&document.body.dataset.menuOpen!=='true',pan:panMap,transform:transformMap,tap:mapTap});
 canvas.addEventListener('pointerdown',e=>{
  if(panel.open||e.button!==0)return;
  if(orderView){tapBoard(e);return;}
  if(keepView){tapKeep(e);return;}
  if(servicing){tapService(e);return;}
  if(washing){if(washing.pointer===null){washing.pointer=e.pointerId;washing.px=e.clientX;washing.py=e.clientY;canvas.setPointerCapture?.(e.pointerId);}return;}
  if(mode==='walk'||mode==='plane'||hasVehicleView()){if((mode==='walk'||mode==='plane')&&lookDrag)return;lookDrag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);return;}
  if(mode!=='map')return;
  // Tocar no mapa com o menu aberto só fecha o menu.
  if(document.body.dataset.menuOpen==='true'){setQuickMenu(false);return;}
  taps.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:taps.size>0});
  if(taps.size>1)for(const p of taps.values())p.moved=true;
 });
 canvas.addEventListener('pointermove',e=>{
  if(washing){const w=washing;if(w.pointer===e.pointerId){washLook((e.clientX-w.px)*.0062,(e.clientY-w.py)*.0062);w.px=e.clientX;w.py=e.clientY;}return;}
  if(lookDrag?.id===e.pointerId&&(mode==='walk'||mode==='plane'||hasVehicleView())){
   const dx=(e.clientX-lookDrag.x)*.008,dy=(e.clientY-lookDrag.y)*.008;
   if(walk){walk.yaw+=dx;walk.pitch=Math.max(-1.24,Math.min(1.24,walk.pitch-dy));}
   else if(planeView){planeView.yaw=Math.max(-1.6,Math.min(1.6,planeView.yaw-dx));planeView.pitch=Math.max(-.45,Math.min(.45,planeView.pitch-dy));}
   else if(tractorCam?.first){tractorCam.look=Math.max(-1.16,Math.min(1.16,tractorCam.look+driverLookShift(dx)));tractorCam.pitch=Math.max(-.68,Math.min(.45,tractorCam.pitch-dy));}
   else if(tractorCam){tractorCam.orbit-=dx;tractorCam.elevation=Math.max(-.40,Math.min(.90,tractorCam.elevation-dy));}
   lookDrag.x=e.clientX;lookDrag.y=e.clientY;return;
  }
  const p=taps.get(e.pointerId);if(p&&Math.hypot(p.x-e.clientX,p.y-e.clientY)>7)p.moved=true;
 });
 canvas.addEventListener('pointerup',e=>{
  if(servicing?.pointer===e.pointerId){serviceRelease();return;}
  if(washing?.pointer===e.pointerId){washing.pointer=null;return;}
  if(lookDrag?.id===e.pointerId)lookDrag=null;
  const p=taps.get(e.pointerId);taps.delete(e.pointerId);if(p&&!p.moved&&mode==='map')mapTap(e);
 });
 canvas.addEventListener('pointercancel',e=>{if(servicing?.pointer===e.pointerId)serviceRelease();if(washing?.pointer===e.pointerId)washing.pointer=null;taps.delete(e.pointerId);if(lookDrag?.id===e.pointerId)lookDrag=null;});
 window.addEventListener('keydown',e=>{
  if(title?.open)return;
  if(e.code==='KeyM'&&!panel.open&&!e.repeat){e.preventDefault();toggleQuickMenu();return;}
  if(orderView&&!panel.open&&boardKey(e))return;
  if(keepView&&!panel.open&&keepKey(e))return;
  if(servicing&&!panel.open&&serviceKey(e))return;
  if(washing&&!panel.open&&washKey(e))return;
  if(mode==='map'&&buildType&&e.code==='Escape'){endLogisticsBuild();return;}
  if(mode==='map'&&!panel.open&&e.code==='Escape'){setQuickMenu(false);return;}
  if(mode==='map'||panel.open)return;
  if(driving()&&e.code==='KeyR'){e.preventDefault();if(!e.repeat)ignition();return;}
  // Motor desligado: só a câmera, o menu e a saída respondem.
  if(driving()&&!engineRunning()&&e.code!=='Escape'&&e.code!=='KeyC'&&e.code!=='KeyV')return;
  if(aux?.id==='mineHauler'&&['KeyE','KeyT'].includes(e.code)){e.preventDefault();if(!e.repeat)(e.code==='KeyE'?toggleMineIntake:toggleMineDump)();return;}
  if(aux?.id==='bucketwheel'&&e.code==='KeyE'){e.preventDefault();if(!e.repeat)toggleBucketWheel();return;}
  if(aux?.id==='meca'&&e.code==='KeyE'){e.preventDefault();if(!e.repeat)toggleMecaGrip();return;}
  if(aux?.id==='meca'&&e.code==='KeyB'){e.preventDefault();if(!e.repeat)activateMecaEther();return;}
  if(walk&&!panel.open&&(e.code==='KeyF'||e.code==='Space'&&fishing.active)){e.preventDefault();if(!e.repeat)pressFishing();return;}
  if(walk&&(e.code==='KeyJ'||e.code==='KeyC')){e.preventDefault();if(!e.repeat)(e.code==='KeyJ'?jumpWalk:switchWalkView)();return;}
  if(aux?.id==='meca'&&e.code==='Space'){e.preventDefault();if(!e.repeat)mecaJump();return;}
  if(aux?.id==='excavator'&&['KeyT','KeyG','KeyY','KeyH'].includes(e.code)){e.preventDefault();excTrackKeys.add(e.code);return;}
  if(isCoop&&walk&&!e.repeat&&(e.code==='Space'||e.code==='KeyE')){e.preventDefault();coopWork();return;}
  if(aux&&!e.repeat&&e.code==='KeyE'){e.preventDefault();swapAuxTool();return;}
  if((isCampaign||isSandbox)&&walk&&!e.repeat&&e.code==='Space'){e.preventDefault();toggleHand();return;}
  if((tractorDrive&&earth.mounted||(aux?.id==='excavator'&&aux.working||aux?.id==='backhoe'||aux?.id==='bucketwheel'))&&['KeyI','KeyJ','KeyK','KeyL'].includes(e.code)){e.preventDefault();loaderKeys.add(e.code);return;}
  if(isCompact()&&!e.repeat&&e.code==='KeyE'){e.preventDefault();smallTip();return;}
  if(isCompact()&&!e.repeat&&e.code==='Space'){e.preventDefault();smallWork();return;}
  if(tractorDrive&&!e.repeat&&e.code==='KeyE'){e.preventDefault();applyLargeHitch();return;}
  if(isRaptor()){
   if(e.code==='KeyB'||e.code==='Space'){e.preventDefault();raptorHeld.add(e.code==='KeyB'?'brake':'handbrake');return;}
   if(!e.repeat&&['KeyT','KeyH','KeyG'].includes(e.code)){
    e.preventDefault();if(e.code==='KeyT')switchRaptorMode();if(e.code==='KeyH')toggleRaptorLights();if(e.code==='KeyG')openRaptorDestinations();return;
   }
  }
  if(isTruck()&&!e.repeat&&e.code==='KeyE'){e.preventDefault();truckAction(haul.cargo&&haul.atShop?'drop':'load');return;}
  if(mode==='plane'){
   if(!flightCodes.has(e.code))return;
   e.preventDefault();flightKeys.add(e.code);
   if(!e.repeat){if(e.code==='KeyC')togglePlaneView();if(e.code==='KeyL')assistPlane();if(e.code==='Space')togglePlaneSpray();if(e.code==='Escape')exitOperation();}
   return;
  }
  if(Object.hasOwn(keyDir,e.code)){e.preventDefault();if(!e.repeat)keys.set(e.code,keyDir[e.code]);}
  if(e.repeat)return;
  if(e.code==='Escape')exitOperation();if(e.code==='KeyC')toggleTractorCamera();if(e.code==='Space'){if(tractorDrive){if(largeRack.attached)applyLargeWork();else if(earth.mounted)workEarth(true);}else toggle();}if(e.code==='KeyE'){if(walk)inspectAhead();else emptyTank();}
 });
 window.addEventListener('keyup',e=>{if(e.code==='KeyF'||e.code==='Space')fishing.hold(false);keys.delete(e.code);flightKeys.delete(e.code);loaderKeys.delete(e.code);excTrackKeys.delete(e.code);
  if(e.code==='KeyB')raptorHeld.delete('brake');if(e.code==='Space')raptorHeld.delete('handbrake');
 });window.addEventListener('blur',()=>{mapTouch.reset();resetExcInputs();wheelLeft.reset();wheelRight.reset();if(aux?.id==='bucketwheel')aux.controller?.stop();if(aux?.id==='excavator')aux.controller?.stop?.();if(aux?.id==='backhoe'){drivingTouch.reset();loaderTouch.reset();if(aux.pose)aux.pose.speed=0;}walkingTouch.reset();keys.clear();loaderKeys.clear();resetFlightTouch();raptorHeld.clear();raptorPointers.clear();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){mapTouch.reset();resetExcInputs();wheelLeft.reset();wheelRight.reset();if(aux?.id==='bucketwheel')aux.controller?.stop();if(aux?.id==='excavator')aux.controller?.stop?.();if(aux?.id==='backhoe'){drivingTouch.reset();loaderTouch.reset();if(aux.pose)aux.pose.speed=0;}walkingTouch.reset();keys.clear();loaderKeys.clear();resetFlightTouch();raptorHeld.clear();raptorPointers.clear();lookDrag=null;save();}});
 el('arrivalSkip').onclick=finishArrival;
 el('handTool').onclick=isCoop?coopWork:toggleHand;el('handChoose').onclick=chooseSandboxHand;
 if(isCoop)el('coopInvite').onclick=coopInvite;
 el('save').onclick=()=>save(true);el('gameMenu').onclick=()=>{routeMark=null;setMark(false);showGameMenu();};el('walk').onclick=()=>startWalk();el('inspectWalk').onclick=inspectAhead;
 planeCamera.onclick=togglePlaneView;planeAssist.onclick=assistPlane;planeSpray.onclick=togglePlaneSpray;
 planeSwap.onclick=()=>{planeInvert=!planeInvert;resetFlightTouch();flightFace();save();};
 compactHitch.onclick=smallHitch;compactTip.onclick=smallTip;compactWork.onclick=smallWork;compactSwitch.onclick=switchSmall;cartUnload.onclick=unloadCart;
 bindFishing();
 el('walkCamera').onclick=switchWalkView;el('walkJump').onclick=jumpWalk;
 tractorCamera.onclick=toggleTractorCamera;el('mecaJump').onclick=mecaJump;el('mecaEquip').onclick=toggleMecaEquip;el('mecaSawEquip').onclick=toggleMecaSawEquip;el('mecaVortexEquip').onclick=toggleMecaVortexEquip;el('mecaFireEquip').onclick=toggleMecaFireEquip;el('mecaEtherEquip').onclick=toggleMecaEtherEquip;el('mecaEtherBoost').onclick=activateMecaEther;el('mecaGrip').onclick=toggleMecaGrip;el('mecaWrist').onclick=()=>{if(aux?.id==='meca'&&!aux.controller.jumping&&!aux.grip.held?.drop){mecaRight.reset();aux.grip.toggleWrist();syncMeca();}};
 loaderHitch.onclick=applyLoaderHitch;guidanceEarth.onclick=earthHint;
 scoopButton.onclick=()=>workEarth(true);el('excScoop').onclick=()=>aux?.id==='backhoe'?scoopBackhoe(aux):scooping(aux,true);el('backhoeMode').onclick=switchBackhoe;el('backhoeLegs').onclick=backhoeLegs;el('excSetup').onclick=showExcControls;
 el('helpersMenu').onclick=()=>{
  const p=farm.get(helpers.activeId??starterId)??farm.list()[0];
  if(!p){setQuickMenu(false);announce('Demarque um campo antes de chamar ajudantes.',['Demarcar campo',beginFieldMark]);return;}
  routeMark=null;setMark(false);if(helpers.itineraryRunning)configureItinerary(p.id);else configureHelpers(p.id);
 };
 el('homePlot').onclick=()=>{routeMark=null;setMark(false);if(isCampaign)campaignFields();else{setQuickMenu(false);goHome();}};el('mark').onclick=()=>{routeMark=null;setMark(!marking);};
 el('earthMenu').onclick=()=>{setMark(false);showEarthMenu();};
 el('close').onclick=closePanel;panel.addEventListener('close',()=>{inspectId=null;});
 el('operationPerformance').onclick=showPerformance;el('operationGraphics').onclick=showGraphics;el('vehicleRecover').onclick=recoverActiveVehicle;
 el('fabHitch').onclick=fabHitch;
 el('engineStart').onclick=ignition;bindMapTab(mapTab,{isOpen:()=>miniOpen,setOpen:setMiniMap});el('miniMapOpen').onclick=showFarmMap;
 el('mediumWarning').onclick=()=>{if(fabTractor(aux?.id)){aux.warning=!aux.warning;syncAux();}};
 el('mineIntake').onclick=toggleMineIntake;el('mineDump').onclick=toggleMineDump;el('wheelPower').onclick=toggleBucketWheel;el('auxTool').onclick=swapAuxTool;el('towCable').onclick=openTow;
 bikeRecover().onclick=()=>{
  if(!['bike','utv'].includes(aux?.id)||!aux.controller.recover?.())return;
  drawAux(aux,0,0);syncAux();applyTractorCamera(.016,true);save();
 };el('exit').onclick=exitOperation;el('combineControls').onclick=headerPanel;implement.onclick=toggle;unload.onclick=emptyTank;
 el('fieldMarkCancel').onclick=el('cancel').onclick=()=>{const pending=routeMark;routeMark=null;setMark(false);if(pending)routeReview(pending.d);};
 el('confirm').onclick=()=>{
  if(!landCheck(draft).ok)return;
  const r=farm.demarcate(draft,starterId);if(!r.ok)return;
  if(r.previous){
   irrigation?.resize(r.previous,r.plot);
   helpers?.resize(r.plot.id);
   handCell=-1;
  }
  const busy=isCampaign&&farm.get(starterId),keep=!!busy&&(busy.plantedAt!==null||busy.cover.includes('2')||!!busy.tank);
  if(isCampaign){if(!keep)selectCareerField(r.plot.id);}else if(!starterId)starterId=r.plot.id;
  const pending=routeMark;routeMark=null;setMark(false);refresh(r.plot);save();
  if(pending)routeChooseCrop(pending.d,pending.index,r.plot.id);
  else if(r.previous&&isCampaign)campaignField(r.plot.id,'Campo ampliado para '+r.plot.area+' células. '+(r.plot.plantedAt===null?'Are a nova faixa antes de semear.':'Após a colheita, prepare a área ampliada.'));
  else if(keep)campaignField(r.plot.id,'Campo criado. O objetivo continua no Campo '+busy.id+', que ainda tem safra.');else inspect(r.plot.id);
 };
 orderButton.onclick=()=>{if(isCampaign)campaignGuide();else{setMark(false);if(ordersOpen())showShopOrders();else showFlourOrder();}};
 el('vehicles').onclick=el('linkFleet').onclick=()=>{routeMark=null;setMark(false);showVehicles();};
 raptorTraction.onclick=switchRaptorMode;raptorDestination.onclick=openRaptorDestinations;raptorHeadlights.onclick=toggleRaptorLights;
 raptorRecover.onclick=()=>{
  if(!isRaptor())return;
  if(!raptorDrive.recover?.()){raptorSay('Pare a picape antes de recuperar.');return;}
  raptorMesh.render(raptorDrive.state);applyTractorCamera(.016,true);refreshRaptorRoute();save();
  raptorSay('Raptor no último ponto seguro.');
 };
 bindRaptorHold(raptorHandbrake,'handbrake');
 el('raptorYardAccess').onclick=showRaptorSheet;
 largeHitch.onclick=applyLargeHitch;largeWork.onclick=applyLargeWork;yardGuide.onclick=()=>showToolsYard(isCompact()?compactYard:largeYard);
 truckLoad.onclick=()=>truckAction('load');truckDrop.onclick=()=>truckAction('drop');truckRoute.onclick=switchTruckRoute;truckItem.onclick=()=>{if(isTruck()&&haul.nextGood())syncTruckCab();};
 el('inventory').onclick=el('linkStock').onclick=()=>{setMark(false);if(isCampaign)campaignStock();else trialBag();};
 el('modeMenu').onclick=el('operationMode').onclick=()=>{routeMark=null;showModes();};el('homeMenu').onclick=()=>{routeMark=null;openMode({name:'menu inicial',url:GAME_MODES[isCampaign?0:1].url});};
 el('landsMenu').onclick=openLands;el('landBuy').onclick=buyLand;el('landClose').onclick=closeLands;
 el('linkFields').onclick=()=>{if(isCampaign)campaignFields();else showSandboxFields();};
 el('trialAccess').onclick=()=>{if(nearTrialFocus())showTrial(trialFocus.kind);};
 el('companies').onclick=el('linkTrade').onclick=()=>{
  if(isCampaign){showPanel('Comércio');lines('Vá pessoalmente até cada estabelecimento.');panelBody.append(button('Mercado Agrícola · vender, sementes e pedidos',()=>campNear(campSites.market)?campaignMarket():campaignLocate('market')),...(shed?[button('Oficina agrícola · lavar, revisar e vender',()=>{if(walk)campaignVisit('workshop');else campaignLocate('workshop');})]:[]),...(boardView?[button('Mural de encomendas · pedidos com bônus',()=>{if(walk)campaignVisit('board');else campaignLocate('board');})]:[]),button('Concessionária Verts · comprar veículos',()=>campNear(campSites.shop)?campaignShop():campaignLocate('shop')),button('Moenda e prensa',()=>campNear(campSites.mill)?campaignMill():campaignLocate('mill')));return;}
  setMark(false);inspectId=null;showPanel('Comércio');
  lines('Dois balcões independentes para testar trocas de materiais e vendas agrícolas.');
  const rows=document.createElement('div');rows.className='rows';panelBody.append(rows);
  const guide=button('Como conseguir a primeira moenda',beginTrial);guide.className='helper-primary';rows.append(guide);
  for(const p of trialStops)rows.append(button('Localizar '+p.title,()=>locateTrial(p.kind)));

 };
 window.addEventListener('resize',()=>{
  walkingTouch.reset();camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);
  if(tractorCam)applyTractorCamera(.016,true);if(planeView){resetFlightTouch();applyPlaneCamera(.016,true);}
 });
}

function coopAccept(state){
 coopClock=state.clock;
 if(coopState?.revision!==state.revision){
  const next=createAgriculture(world);next.load(state.farm);
  farm=next;starterId=next.list()[0].id;
 }
 const phase=farm.stage(farm.get(starterId));
 if(coopState?.revision!==state.revision||coopState.phase!==phase)refresh();
 coopState={...state,phase};
 coopPeer.set(state.peer);
 if(state.note){coopNote=state.note;coopNoteUntil=last+1700;}
}
function coopEnter(code,state){
 coopRoom=code;coopAccept(state);
 const p=farm.get(starterId),x=p.x+(state.slot===1?1:p.width-2),z=p.z+p.depth;
 const start=canWalk(x,z)?{x,z}:map.spawn;
 startWalk({...start,yaw:0,pitch:-.29});
 uiText(el('operationTitle'),'Cooperativo · Jogador '+state.slot);
 el('inspectWalk').hidden=true;el('coopInvite').hidden=false;el('handTool').hidden=false;
 uiText(el('exit'),'Sair da sala');coopNext=0;if(state.slot===1)coopInvite();
}
function coopInvite(){
 if(!coopRoom)return;
 showPanel('Convide o segundo jogador');
 lines('Envie o link a quem já tem acesso ao FABRIK Agro. A sala tem duas vagas e dura 24 horas.');
 const invite=new URL(location.href);invite.hash=coopRoom;
 const input=document.createElement('input');
 input.type='text';input.readOnly=true;input.value=invite.href;input.setAttribute('aria-label','Link da sala');
 input.style.cssText='width:100%;min-height:44px;font-size:16px';
 panelBody.append(input,button('Copiar link',async()=>{
  try{await navigator.clipboard.writeText(invite.href);lines('Link copiado.');}
  catch{input.focus();input.select();}
 }),button('Voltar ao campo',closePanel));
}
function coopConfirmExit(){
 showPanel('Sair da sala?');
 lines('O campo compartilhado fica na sala até o fim das 24 horas. Guarde o link se quiser voltar.');
 panelBody.append(button('Continuar jogando',closePanel),button('Voltar ao Sandbox',()=>{location.href='./?modo=sandbox&v=01233';}));
}
function coopTarget(){
 if(!walk)return null;
 const x=Math.round(walk.x),z=Math.round(walk.z);
 const paths=[{x:Math.round(walk.x+Math.sin(walk.yaw)*.75),z:Math.round(walk.z-Math.cos(walk.yaw)*.75)},{x,z}];
 const p=farm.get(starterId),job=handJob(farm,p),before={plow:'0',seed:'1',harvest:'2'}[job];
 const candidates=paths.filter(q=>farm.at(q.x,q.z)?.id===starterId&&Math.hypot(q.x-walk.x,q.z-walk.z)<=1.35);
 return candidates.find(q=>p.cover[(q.z-p.z)*p.width+q.x-p.x]===before)??candidates[0]??null;
}
async function coopSend(op,payload={}){
 if(coopBusy||!coopRoom||!walk)return;
 coopBusy=true;
 try{coopAccept(await coopRequest(op,{code:coopRoom,pose:walk,...payload}));}
 catch(e){coopNote=e.status===404?'A sala expirou. Saia e crie outra.':e.status===403?e.message:'Sem conexão. Reconectando…';coopNoteUntil=last+1600;}
 finally{coopBusy=false;coopNext=last+260;}
}
function coopWork(){
 const q=coopTarget();
 if(!q){coopNote='Vá até o campo de trigo para usar a ferramenta.';coopNoteUntil=last+1800;return;}
 if(!coopBusy){coopToolMotion=.24;coopSend('work',q);}
}
function coopTick(now,dt){
 if(!coopRoom||!walk)return;
 if(!document.hidden&&now>=coopNext&&!coopBusy)coopSend('sync');
 coopPeer.step(dt);
 const p=farm.get(starterId),job=handJob(farm,p),c=farm.coverage(p),q=coopTarget();
 const label={plow:'Arar',seed:'Semear trigo',harvest:'Colher trigo'}[job];
 preview.visible=!!q&&!!label&&!panel.open;
 if(q)preview.position.set(q.x,.026,q.z);
 const tool=el('handTool');tool.disabled=!q||!label;
 uiText(tool,label??'Aguardando trigo');
 coopToolMotion=Math.max(0,coopToolMotion-dt);handTools.use(job,Math.sin(coopToolMotion/.24*Math.PI));
 const phase=job==='plow'?(p.area-c.raw)+'/'+p.area+' arados':job==='seed'?c.seeded+'/'+p.area+' semeados':
  job==='harvest'?c.seeded+' quadrados para colher':'Pronto em '+growTime(farm.secondsLeft(p));
 uiText(el('operationInfo'),(coopState.peer?'Dupla conectada':'Aguardando parceiro')+' · '+(now<coopNoteUntil?coopNote:phase+' · Estoque da dupla: '+farm.bagged()));
}

// A precisão da profundidade depende de onde a câmera começa a enxergar. Com 5 cm fixos, camadas
// finas de prédios e placas piscavam ao longe; só a visão em 1ª pessoa precisa de tão perto.
function fitCameraDepth(){
 const inside=campArrival==='cinematic'||(walk?!farmer.root.visible:tractorCam?.first||planeView?.first);
 // A órbita do Boreal começa a mais de 5 células. Reservar precisão para
 // os relevos das chapas e das rodas, inclusive em telas com profundidade de 16 bits.
 const borealOrbit=mode==='boreal'&&tractorCam&&!inside&&!walk;
 const near=borealOrbit?.6:inside?.05:walk?.12:tractorCam||planeView?.2:Math.min(.6,Math.max(.12,camera.position.distanceTo(orbit.target)*.04));
 if(Math.abs(camera.near-near)>.02){camera.near=near;camera.updateProjectionMatrix();}
}
// Rastros: só desenho, a partir de onde cada veículo está depois de andar. Fora do save.
let wheelTracks=null,footTracks=null,mecaSteps=null;
// Quanto a superfície desenhada fica acima do terreno: estrada, lama e terra lavrada têm malha própria.
function surfaceLift(x,z){
 const i=world.idx(Math.round(x),Math.round(z));if(i<0)return 0;
 if(farm?.contains(i))return .030;
 return roadMudAt(mudPatches,x,z)?.045:world.publicRoads.mask[i]||(sandboxRoads?.strength(x,z)??0)>.4?.020:0;
}
// Média em volta do pneu, para a passagem do mato para a estrada não dar um degrau.
const wheelLift=(x,z)=>(2*surfaceLift(x,z)+surfaceLift(x+.3,z)+surfaceLift(x-.3,z)+surfaceLift(x,z+.3)+surfaceLift(x,z-.3))/6;
function trackGround(x,z){
 const i=world.idx(Math.round(x),Math.round(z)),y=earth?.height(x,z)??0;
 if(i<0||world.waterAt(i)&&!isSandbox||(riverTrial?.depth(x,z)??0)>.04||onAirstrip(airstrip,x,z)||marketView?.yard(x,z)||verts?.yard(x,z)||shed?.yard(x,z)||campHome&&insideHouse(campHome,x,z))return {y,kind:0,k:0};
 // A terra lavrada é desenhada um pouco acima do terreno.
 if(farm?.contains(i))return {y:y+.045,kind:2,k:.62};
 const road=world.publicRoads.mask[i]||(sandboxRoads?.strength(x,z)??0)>.4||circuitAt(raptorCircuit,x,z).track;
 return road?{y:y+(roadMudAt(mudPatches,x,z)?.056:.034),kind:3,k:.34}:{y:y+.02,kind:1,k:.5};
}
function updateTracks(){
 if(!world||!earth||campArrival==='cinematic')return;
 wheelTracks??=createTracks(scene,{ground:trackGround,name:'Rastros dos veículos'});
 footTracks??=createTracks(scene,{ground:trackGround,capacity:260,name:'Pegadas'});
 const steps=farmer===farmerModel&&farmerModel?.steps;
 if(steps){
  if(walk&&!jumpHeight)for(const p of steps)footTracks.stamp(p.x+Math.sin(p.yaw)*.03,p.z+Math.cos(p.yaw)*.03,p.yaw,{w:.095,length:.19,flip:p.side==='D'});
  steps.length=0;
 }
 if(!isCoop){
  const seen=new Set(),roll=(id,pose,up=false)=>{seen.add(id);if(up)wheelTracks.lift(id);else wheelTracks.roll(id,pose,CONTACTS[id]);};
  const shown=r=>({x:r.position.x,z:r.position.z,yaw:r.rotation.y});
  if(drive?.visual)roll('combine',shown(drive.visual.root));
  for(const {id,pose} of walkingVehicles())if(CONTACTS[id]&&!seen.has(id)){
   const held=campAux.meca?.grip?.held;
   roll(id,id==='tractor'?shown(tractor.root):pose,!!(pose.airborne||pose.recovering||pose.fallen||pose.withinDeck||pose.loopAngle!=null||pose.rigid?.up<.55||id==='plane'&&!pose.ground||held?.kind==='vehicle'&&held.id===id));
  }
  const cart=compactHaul?.trailer;if(cart&&compactMesh?.cart?.visible&&!fleetDamage?.erased('trailer'))roll('trailer',cart);
  const meca=campAux.meca,frame=meca&&!fleetDamage?.erased('meca')&&meca.controller?.frame();
  if(frame){
   // Cada pé do MECA marca ao pousar; na queda de um pulo, os dois.
   const key=frame.steps+(frame.jump==='air'?.5:0);
   if(mecaSteps!==null&&key!==mecaSteps&&frame.jump!=='air')for(const f of mecaSteps%1?frame.feet:[frame.feet[1-frame.swing]])wheelTracks.stamp(f.x,f.z,f.yaw??meca.pose.yaw,{w:.82,length:1,kind:'belt'});
   mecaSteps=key;
  }
 }
 wheelTracks.tick();footTracks.tick();
}
// Animais: vivem em volta do jogador, fora do save. Nada aqui muda lavoura, veículo ou dinheiro.
let animals=null,animalView=null,animalPlaces=[],animalCars=[],animalNext=0,animalFocus=null;
const animalSight=new T.Frustum(),animalLens=new T.Matrix4(),animalPoint=new T.Vector3();
function animalClear(x,z,r=.2){
 const fits=(a,b)=>canWalk(a,b)&&(riverTrial?.depth(a,b)??0)<.05&&!(campHome&&insideHouse(campHome,a,b));
 if(!fits(x,z)||r>.15&&!(fits(x+r,z)&&fits(x-r,z)&&fits(x,z+r)&&fits(x,z-r)))return false;
 return !animalCars.some(v=>Math.hypot(v.x-x,v.z-z)<1.25+r)&&!fabContains(x,z,r);
}
function animalWild(x,z){
 const i=world.idx(Math.round(x),Math.round(z));
 return trackGround(x,z).kind===1&&!farm.contains(i)&&!animalPlaces.some(p=>Math.hypot(p.x-x,p.z-z)<(p.kind==='shop'||p.kind==='market'?17:7));
}
const jaguarWoods=(x,z)=>{const v=villageSite(world);return !animalPlaces.some(p=>Math.hypot(p.x-x,p.z-z)<26)&&!(v&&Math.hypot(v.x-x,v.z-z)<RESERVE+12);};
const animalWoods=()=>animalWoods.list??=world.deposits.filter(d=>d.k==='wood').map(d=>{const c=d.cells.map(i=>world.coords(i));return {x:c.reduce((n,q)=>n+q.x,0)/c.length,z:c.reduce((n,q)=>n+q.z,0)/c.length};});
function updateAnimals(now,dt){
 if(isCoop||!world||!earth||!farm||campArrival==='cinematic')return;
 const me=mapPlayer(),focus=me??(mode==='map'?{x:orbit.target.x,z:orbit.target.z}:null);if(!focus)return;
 animals??=createAnimals({clear:animalClear,wild:animalWild,guests:jaguarVisit?['jaguar']:[],
  // A onça só vive longe de casa, loja, ponto de serviço e da vila abandonada.
  deep:jaguarWoods,
  seen:(x,z)=>animalSight.containsPoint(animalPoint.set(x,earth.height(x,z)+.4,z)),
  wood:(x,z)=>Math.abs(Math.min(60,...animalWoods().map(d=>Math.hypot(d.x-x,d.z-z)))-10)*.35});
 animalView??=createAnimalsView(scene,{ground:(x,z)=>footGround(x,z)+surfaceLift(x,z)});
 if(now>=animalNext){
  animalNext=now+250;animalCars=walkingVehicles().map(v=>v.pose);animalPlaces=mapPlaces();
  animalSight.setFromProjectionMatrix(animalLens.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 }
 const threats=animalCars.filter(p=>Math.abs(p.speed??0)>.35).map(p=>({x:p.x,z:p.z,speed:p.speed,vehicle:true}));
 if(me){
  const old=animalFocus,went=old&&dt>0?Math.hypot(me.x-old.x,me.z-old.z)/dt:0;animalFocus={x:me.x,z:me.z,speed:went<60?(old?.speed??0)+(went-(old?.speed??0))*Math.min(1,dt*8):0};
  if(mode==='walk')threats.push({...animalFocus,vehicle:false});
  else if(mode!=='plane'||planeState?.ground)threats.push({...animalFocus,vehicle:true});
 }
 for(const figure of [nightFigure?.figure,nightCaller?.figure,dawn?.figure])if(figure)threats.push({x:figure.x,z:figure.z,speed:Math.max(3,figure.speed),vehicle:false}); // bicho nenhum fica perto dele
 animals.update(dt,focus,threats,perfMode==='economy'?{rabbit:3,deer:1}:undefined);
 animalView.update(dt,animals.list,camera);
}
function drawFrame(now,dt){
 updateTracks();
 updateAnimals(now,dt);
 fitCameraDepth();
 if(landsVisual)landsVisual.mesh.visible=mode==='map'&&(landView||marking||!!buildType);
 drawTowCable();if(towing.cable&&towBlocked)uiText(el('operationInfo'),'Cabo esticado · carga bloqueada. Solte ou mude de direção.');
 if(campArrival!=='cinematic'){
  const sky=weather.tick(dawn?.figure?0:dt,quietWeather);raining=sky.intensity>.3;
  if(now-snowDateCheck>=5000){snowDateCheck=now;snowActive=isSandbox&&christmasSnow();}
  weatherView.update(dt,seasonalSky(sky,snowActive),camera);tickDay(dt);
  if(snowView)setSeasonalSnowCover(snowView.update(dt,snowActive,camera,{economy:perfMode==='economy',reduced:quietWeather}));
 }
 if(mode!=='map'&&mode!=='walk'&&now<exitNoticeUntil)uiText(el('operationInfo'),exitNotice);
 const inCrop=walk??(['bike','bicycle','utv'].includes(aux?.id)?aux.pose:null);
 visual?.update(camera,now*.001,{still:quietWeather,focus:inCrop&&{x:inCrop.x,y:earth.height(inCrop.x,inCrop.z)+.6,z:inCrop.z},opening:aux?.id==='utv'?.58:.27,reach:PLANTS[gfx.plants].reach*(perfMode==='economy'?.7:1.19)});
 updateVegetationWind(now*.001,gfx.wind==='on'&&!quietWeather?'high':'basic',gfx.soil==='on'?'balanced':'basic');
 camera.updateMatrixWorld();if(isCampaign){updateCareerGuide();restockVerts();syncVertsOffer();}updateBoardButton();updateMiniMap(now);vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(vp);
 if(campArrival==='cinematic')focus.set(campHome.x,0,campHome.z);
 else if(planeView)focus.set(planeState.x,0,planeState.z);
 else if(walk||tractorCam?.first)focus.copy(camera.position);
 else if(tractorCam){const p=tractorState();focus.set(p.x,0,p.z);}
 else focus.copy(orbit.target);
 marketView?.update(camera.position,walk,dt);boardView?.update(camera.position,dt,quietWeather);verts?.update(camera.position);shed?.update(camera.position);washBay?.lod(camera.position);tickGrime(dt);
 holidayVisual?.update(dt,focus);
 env.update(walk||tractorCam?.first?0:camera.position.distanceTo(focus),marking?'farm':'inspect',focus,frustum,camera,{dt,night:graphics.night,settings,pixels:innerHeight});
 logisticsView?.update(Math.min(1,timeCarry/.4),dt,spraying,camera,sprinklerTraffic);
 fleetDamage?.hideErased();
 tickSleep(dt);drawNight(dt);graphics.update(dt,focus,walk||tractorCam?.first?0:camera.position.distanceTo(focus));graphicsFrame(now,dt);
 if(aux?.fab&&tractorCam&&!tractorCam.first)renderMediumView();else graphics.render(scene,camera);
 requestAnimationFrame(loop);
}
function loop(now){
 if(restarting)return;
 if(document.hidden){last=0;perfGate.reset();requestAnimationFrame(loop);return;}
 if(!perfGate.accept(now,AGRO_PERFORMANCE[perfMode].fps)){requestAnimationFrame(loop);return;}
 const elapsed=last?(now-last)*.001:0,dt=Math.min(.055,elapsed);last=now;
 if(isCoop){
  if(walk&&!panel.open)moveWalk(dt,new Set(keys.values()));
  coopTick(now,dt);drawFrame(now,dt);return;
 }
 // O fundo do menu é imagem: poucos quadros preparam a cena por trás dele e depois a placa de vídeo descansa.
 if(title?.open){if(titleFrames>0){titleFrames--;drawFrame(now,dt);}else requestAnimationFrame(loop);return;}
 // While the film is on screen, only update the scene and renderer; no farm ticks or control polling.
 if(campArrival==='cinematic'){
  if(!document.hidden)updateArrival(Math.max(0,Math.min(.11,elapsed)));
  drawFrame(now,dt);return;
 }
 if(noticeUntil&&now>=noticeUntil)hideNotice();
 // Depois de desligado, o trator velho ainda solta a última fumaça e para de tremer.
 {const o=campAux.old;if(o&&aux!==o&&(o.visual.smoke.active()||o.visual.state.shake>.01))drawAux(o,dt,0);}
 if(campHomeVisual){const p=walk&&worldPoint(campHome,walk.x,walk.z);campHomeVisual.userData.setNear(Math.hypot(camera.position.x-campHome.x,camera.position.z-campHome.z)<9);campHomeVisual.userData.moveDoor(!!p&&(insideHouse(campHome,walk.x,walk.z)||Math.hypot(p.x-doorCenter.x,p.z-doorCenter.z)<1.95),dt);}
 el('trialAccess').hidden=!(nearTrialFocus()&&!panel.open);
 const showTruckYard=!isCampaign&&raptorYard&&mode==='map'&&!panel.open&&!marking&&Math.hypot(orbit.target.x-raptorYard.x,orbit.target.z-raptorYard.z)<2.4;
 el('raptorYardAccess').hidden=!showTruckYard;
 if(engineCrank>0){engineCrank-=dt;if(engineCrank<=0)syncEngine();}
 if(driving()&&op.dataset.engine!==(engineRunning()?'on':'off'))syncEngine();
 const dirs=engineRunning()?new Set(keys.values()):new Set();
 compactTipTime=Math.max(0,compactTipTime-dt);
 const groundKind=machineGround&&(aux?.id??(tractorDrive?'tractor':null));
 const groundPose=groundKind?(aux?.pose??tractorDrive?.pose):null;
 const groundBefore=groundPose?{x:groundPose.x,z:groundPose.z,yaw:groundPose.yaw}:null;
 if(!panel.open){if(isRaptor())moveRaptor(Math.min(.09,elapsed),dirs);else if(isCompact())moveCompact(dt,dirs);else if(planeView)updatePlane(dt);else if(walk)moveWalk(dt,dirs);else if(tractorDrive||aux)moveTractor(dt,dirs);else if(drive)moveDrive(dt,dirs);else if(!isTruck())orbit.update();}
 if(machineGround&&groundKind!=='meca')machineGround.sweep(groundKind,groundBefore,groundKind?(aux?.pose??tractorDrive?.pose):null);
 if(isTruck()||haul?.active){if(fleetDamage?.broken('truck'))haul.pause();else stepTruck(dt,dirs);}
 const mining=campAux.bucketwheel;if(mining&&aux!==mining&&mining.process.amount&&!fleetDamage?.broken('bucketwheel')){mining.process.stop();advanceWheel(mining,dt,false);drawAux(mining,0,0);}
 const mover=tractorDrive?.pose,loadVelocity=mover?{x:Math.sin(mover.yaw)*mover.speed,z:Math.cos(mover.yaw)*mover.speed}:undefined;
 const digger=campAux.excavator?.visual,armVelocity=aux?.id==='excavator'?excMotion:undefined;
 const retro=campAux.backhoe?.visual,retroLoads=retro?[[retro.frontFrame,earth.backhoeFront],[retro.rearFrame,earth.backhoeRear]]:[];
 earth.tick(dt,earth.mounted?tractor.bucketFrame:null,loadVelocity,digger?.bucketFrame,armVelocity,retroLoads);
 refreshEarth(dt);demolition?.update(dt);fleetDamage?.update(dt);coastTick(dt);
 granules.update(earth.held,earth.loose,earth.mounted?tractor.bucketFrame:null,earth.excavator,digger?.bucketFrame,retroLoads);
 if((helpers.activeId!==null||helpers.itineraryRunning)&&!drive&&!tractorDrive){if(fleetDamage?.broken('tractor')||fleetDamage?.broken('combine'))pauseHelpers();else stepHelpers(dt);}
 timeCarry+=dt;auto+=dt;
 if(timeCarry>=.4){
  timeCarry-=.4;world.advance();logistics?.step();irrigation?.tick(farm,world.getClock());if(millTrial.update()){millRunning=false;save();}if(isCampaign&&raining&&farm.rain()){compactDirty=true;if(walk)vehicleQuickNotice('A chuva regou metade da lavoura.');}if(isCampaign&&world.getClock()%SPRINKLER_TICKS===0){spraying=farm.sprinkle();if(spraying.size)compactDirty=true;}if(farm.updateClock()||helperDirty||planeChanged||compactDirty){refresh();helperDirty=false;planeChanged=0;compactDirty=false;}else visual.grow(world.getClock());tickShopOrders();tickBoard();tickUpkeep();if(buildMissing&&wallet().state().cash>=buildMissing)drawLogisticsDraft();syncOrderButton();syncFieldStatus();
 }
 if(auto>=8){auto=0;syncFleetDamage();save();}
 if(millRunning)millView?.spin(dt);
 tickVortex(dt);tickFire(dt);raptorDirt?.step(dt);drawFrame(now,dt);
}
async function boot(){
 const response=await fetch('./mapa-fabrik.json?v=001');if(!response.ok)throw Error('Mapa indisponível.');
 map=await response.json();const saveData=loadProgress();world=createAgroWorld(map,saveData?.clock??0);if(saveData){world.releaseRetired();if(isSandbox)retireTitan(saveData,world,map.spawn);}
 // Formerly parked vehicles already have their physical positions in the save.
 combineTransit=saveData?.combineTransit===true||saveData?.garage?.transit===true;
 if(isCoop)world.getClock=()=>coopClock;
 const wetBed=isSandbox?createSandboxBed(world):null;
 const oldCourse=isSandbox?savedCourse(world,saveData?.course):null;
 const oldRocks=isSandbox&&Array.isArray(saveData?.sandboxRocks)?saveData.sandboxRocks.filter(r=>r&&[r.x,r.z,r.r,r.h].every(Number.isFinite)&&r.r>0&&r.r<=2&&r.h>=0&&r.h<=1).slice(0,8):null;
 if(oldCourse||oldRocks)sandboxCourseGround=createCourseGround(world,oldCourse,oldRocks??[]);
 const sandboxBed=isSandbox?(x,z)=>wetBed(x,z)+sandboxCourseGround(x,z):null;
 earth=createGranularEarth(world,saveLocked?null:saveData?.earth,worksBlocked,(x,z)=>isWaterMap||inRiverTrial(riverTrial?.site,x,z),{baseHeight:sandboxBed??(()=>0),editableBed:isSandbox,sandbox:isSandbox,fineTerrain:isSandbox,onCoverClear:(x,z)=>env?.refreshAgriculture({x,z,width:1,depth:1}),onChange:(x,z)=>{
  if(!isSandbox)return;
  const cell={x,z,width:1,depth:1};
  sandboxSurfaces?.clearRect(cell);sandboxRoads?.clearRect(cell);
  if(onAirstrip(airstrip,x,z)){runwayRemoved=true;if(planeMesh)planeMesh.runway.visible=false;}
  if(!travelSoil&&farm?.disturb(x,z))compactDirty=true;
 }});
 scene=new T.Scene();requestFarmer(); // Em paralelo: a abertura do jogo não espera o personagem.
 granules=makeGranularView(scene,MAX_GRAINS);scene.background=new T.Color(0xa5bfcc);scene.fog=new T.FogExp2(0xa5bfcc,.0065);
 camera=new T.PerspectiveCamera(47,innerWidth/innerHeight,.05,650);
 renderer=new T.WebGLRenderer({antialias:true,powerPreference:mobileDisplay?'low-power':'high-performance'});
 applyPerformance();renderer.outputColorSpace=T.SRGBColorSpace;
 el('view').append(renderer.domElement);orbit=new OrbitControls(camera,renderer.domElement);
 orbit.minPolarAngle=.09;orbit.maxPolarAngle=1.33;orbit.minDistance=3;orbit.maxDistance=190;orbit.enableDamping=false;
 orbit.touches.ONE=T.TOUCH.PAN;orbit.touches.TWO=T.TOUCH.DOLLY_PAN;orbit.mouseButtons.LEFT=T.MOUSE.PAN;
 const ambient=new T.HemisphereLight(0xf7f6e2,0x6d7758,2.5);scene.add(ambient);
 const sun=new T.DirectionalLight(0xffead1,2.3);sun.position.set(-66,108,-24);scene.add(sun);
 weather=createWeather(saveLocked?null:saveData?.weather);
 graphics=createGraphics({renderer,scene,camera,sun,ambient,settings:gfx});
 dayClock=createDayClock(isCoop||saveLocked?null:nightVisit?{hour:18.6,nights:FIGURE.first-1}:keepVisit?{hour:7.2,nights:FIGURE.first}:postVisit?{hour:17.6,nights:FIGURE.first+1}:woodVisit?{hour:19.2,nights:CALLER.first-1}:dawnVisit?{hour:4,nights:CALLER.first+4}:saveData?.day);graphics.setHour(dayClock.hour);nightLamp=createNightLamp(scene);
 // Em segundo plano o sistema costuma recolher o vídeo: a escolha do jogador continua valendo.
 graphics.onLost=()=>{if(!document.hidden)gfxFallback('Os gráficos voltaram à Clássica porque o aparelho ficou sem memória de vídeo.');};
 graphics.onRestored=()=>{syncGraphics();applyPerformance();graphics.configure(gfx);};
 addEventListener('pagehide',()=>gfxGuard.end());
 weatherView=createWeatherView(scene,graphics.look.sun,graphics.look.ambient,(x,y,z)=>!!(campHome&&y<3&&insideHouse(campHome,x,z)||y<2.6&&(marketView?.service(x,z)||verts?.inside(x,z)||shed?.inside(x,z))),graphics.look);
 if(isSandbox){snowView=createSnowView(scene);snowActive=christmasSnow();setSeasonalSnowCover(snowActive?.32:0);}else setSeasonalSnowCover(0);
 const floor=new T.Mesh(new T.PlaneGeometry(192,192),new T.MeshBasicMaterial()),grid=new T.GridHelper(192,192);
 floor.rotation.x=-Math.PI/2;grid.position.set(95.5,.014,95.5);scene.add(floor,grid);
 preview=new T.Mesh(new T.BoxGeometry(1,.014,1),new T.MeshBasicMaterial({transparent:true,opacity:.35,color:0x99d57f}));scene.add(preview);preview.visible=false;
 if(isSandbox){fleetDamage=createSandboxFleet(saveLocked?null:saveData?.fleetDamage,scene,earth.height);runwayRemoved=saveData?.runwayRemoved===true;sandboxSurfaces=createSandboxSurfaces(world,saveLocked?null:saveData?.roadsRemoved);demolition=createSandboxDemolition(world,scene,earth.height,saveLocked?null:saveData?.demolition);machineGround=createMachineGround(world,e=>{
  const free=p=>!sandboxTrees?.blocks(p.x,p.z,.32,env.treePresent)&&(sandboxRoads?.strength(p.x,p.z)??0)<.5&&!sandboxSurfaces?.roadAt(p.x,p.z);
  const a=earth.resolution>1?e.fineSource:e.source,b=earth.resolution>1?e.fineDestination:e.destination;
  if(!free(a)||!free(b)||onField(world,farm.contains,a)||onField(world,farm.contains,b))return false;
  travelSoil=true;try{return earth.pressure(a,b,e.units);}finally{travelSoil=false;}
 });sandboxTrees=createSandboxTrees(world,saveLocked?null:saveData?.fallenTrees,earth.height,saveLocked?null:saveData?.removedTrees);sandboxRoads=createSandboxRoads(world,saveLocked?null:saveData?.roadsBuilt);sandboxRoads.markAll();}
 if(isSandbox)heavyGround=makeHeavyGround(earth.height,(x,z,r)=>[...sandboxTrees.wheelObstacles(x,z,r),...(env?.movedStoneObstacles(x,z,r)??[])],(x,z,r)=>demolition.rubbleObstacles(x,z,r));
 // Na visita isolada, reserve o campo e a cabeceira antes de gerar árvores.
 const cornPlot=cornVisit||canolaVisit||soilVisit?{...map.starter,x:64,z:110}:handVisit?{...map.starter,x:60,z:110,width:16,depth:13}:null;
 env=createEnvironment(scene,floor,grid,{movedStones:saveLocked?[]:saveData?.movedStones,vortexCleared:isSandbox&&!saveLocked?saveData?.vortexCleared:[],sandboxBed,sandboxTrees,demolition,fineTerrain:isSandbox,treeHeight:earth.height,coverCleared:earth.vegetationCleared,onTreesExpired:ids=>{if(towing.cable?.target.id.startsWith('log:')&&ids.includes(Number(towing.cable.target.id.slice(4))))releaseTow();save();},sandboxRoadPaint:isSandbox?(x,z)=>Math.max(sandboxRoads.paint(x,z),circuitAt(raptorCircuit,x,z).track&&!earth.hasGround(x,z)? .78:0):null,footprintClears:structureCovers,villageTaken:(...q)=>!saveLocked&&!!saveData&&oldVillageTaken(saveData,...q),villageSaved:saveLocked?null:saveData?.oldVillage,agricultureClears:(w,i,tree=false)=>{
  if(farm?.contains(i)||logistics?.exists(i))return true;
  const {x,z}=w.coords(i);if(marketView?.yard(x,z,.32))return true;if(boardGlade(x,z)||shed?.yard(x,z,1))return true;if(posts?.glade(x,z)&&(tree||posts.list.some(p=>p.x===x&&p.z===z)))return true;if(verts?.yard(x,z))return true;
  if(sandboxRoads?.strength(x,z)>.12)return true;
  if(cornPlot&&x>=cornPlot.x-3&&x<cornPlot.x+cornPlot.width+3&&z>=cornPlot.z-8&&z<cornPlot.z+cornPlot.depth+3)return true;
  if(isSandbox&&x>=map.starter.x&&x<map.starter.x+map.starter.width&&z>=map.starter.z&&z<map.starter.z+map.starter.depth)return true;
  if(campHome){const p=worldPoint(campHome,x,z);if(p.x>=-5&&p.x<=2&&p.z>=-2&&p.z<=4)return true;}
  if((!isSandbox&&earth.hasGround(x,z))||earth.stand&&Math.abs(x-earth.stand.x)<2&&z>=earth.stand.z-3&&z<=earth.stand.z+4)return true;if(circuitAt(raptorCircuit,x,z).track)return true;
  if((compactYard&&Math.abs(x-compactYard.x)<3&&Math.abs(z-compactYard.z)<3)||(largeYard&&Math.abs(x-largeYard.x)<3&&Math.abs(z-largeYard.z)<3)||(raptorYard&&Math.hypot(x-raptorYard.x,z-raptorYard.z)<3.2)||raptorTrail?.rocks.some(r=>Math.hypot(r.x-x,r.z-z)<r.r+.55))return true;
  if(onAirstrip(airstrip,x,z))return true;
  const d=drive?.dock??helperDock??parkedManual?.dock;if(!d?.external)return false;
  return x>=d.x&&x<d.x+d.width&&z>=d.z&&z<d.z+d.depth;
 }});
 syncGraphics();env.sync(world);if(saveData)env.releaseGlade();demolition?.restoreOrphans();
 if(!demolition)world.scenerySolid=(x,z)=>env.villageBlocks(x,z,.08);
 mudPatches=placeRoadMud(world,map.spawn);
 sandboxSurfaces?.restore();sandboxSurfaces?.markAll();
 if(isSandbox){clearAlteredMud();for(const p of mudPatches)sandboxMudVisuals.set(p.id,addRoadMud(scene,[p]));}
 else addRoadMud(scene,mudPatches);
 truckTraction=createMudTraction(mudPatches,'truck');
 farm=createAgriculture(world,{freeform:isSandbox,watering:isCampaign||wetVisit||handVisit,seeds:isCampaign?{left:crop=>campaign.seedStock(crop),use:(crop,n)=>campaign.takeSeeds(crop,n)}:null,fertilizer:isCampaign?{left:()=>campaign.fertilizerStock(),use:n=>campaign.takeFertilizer(n)}:null,yieldQuarter:isWaterMap?(p,j)=>irrigation?.yieldQuarter(p,j)??4:null,protectedCell:(i,loading)=>{const {x,z}=world.coords(i);
 if(!loading&&marketView?.yard(x,z,.49))return true;
 if(!loading&&(verts?.yard(x,z,.49)||shed?.yard(x,z,.49)))return true;
 if(isSandbox)return !loading&&(env.agricultureBlocked(i,x,z)||world.agroSolids.has(i)||sandboxTrees.blocks(x,z,.36,env.treePresent)||(riverTrial?.depth(x,z)??0)>.055);
 return world.protectedCells.has(i)||(!loading&&((isCampaign&&campSites&&walkingVehicleBlocked(x,z))||(!isSandbox&&circuitAt(raptorCircuit,x,z).track)||(compactYard&&Math.hypot(x-compactYard.x,z-compactYard.z)<3.35)||(largeYard&&Math.hypot(x-largeYard.x,z-largeYard.z)<3.35)||(raptorYard&&Math.hypot(x-raptorYard.x,z-raptorYard.z)<2.7)||raptorTrail?.rocks.some(r=>Math.hypot(r.x-x,r.z-z)<r.r)||onAirstrip(airstrip,x,z)||(isSandbox&&sandboxTrees.blocks(x,z,.36,env.treePresent))||(isWaterMap?(riverTrial?.depth(x,z)??0)>.055:earth.hasGround(x,z))||(earth.stand&&Math.abs(x-earth.stand.x)<2&&z>=earth.stand.z-3&&z<=earth.stand.z+4)||world.agroBlockAt(i)||env.agricultureBlocked(i,x,z)));}});
 if(saveData)try{farm.load(saveData.farm);starterId=farm.get(saveData.starterId)?.id??farm.list()[0]?.id??0;}
 catch{saveLocked=true;}
 if((cornVisit||canolaVisit)&&!saveData&&!saveLocked){
  // Prévia jogável em chave própria, sem substituir a partida do Sandbox.
  const {x,z,width,depth}=cornPlot,area=width*depth,crop=canolaVisit?'canola':'corn';
  farm.load({version:6,nextId:2,bagged:0,baggedCrops:{},plots:[{id:1,x,z,width,depth,area,crop,
   state:'prepared',axis:'z',cover:'2'.repeat(area),plantedAt:world.getClock()-Math.floor(cropTicks({crop})*(canolaVisit?.62:1)),tank:0,stock:0,stockCrops:{}}]});
  starterId=1;env.refreshAgriculture(farm.get(starterId));
 }
 if(handVisit&&!saveData&&!saveLocked){
  // Da esquerda para a direita: trigo maduro (foice), trigo novo (regador) e terra arada (sementes). A enxada usa a grama em volta.
  const {z}=cornPlot,depth=8,area=4*depth,now=world.getClock(),grown=cropTicks({crop:'wheat'});
  farm.load({version:6,nextId:4,bagged:0,baggedCrops:{},plots:[['2',grown],['2',Math.floor(grown*.3)],['1',null]].map(([cover,age],i)=>({id:i+1,x:cornPlot.x+i*6,z,width:4,depth,area,
   crop:'wheat',state:'prepared',axis:'z',cover:cover.repeat(area),plantedAt:age===null?null:now-age,tank:0,stock:0,stockCrops:{}}))});
  starterId=1;for(const p of farm.list())env.refreshAgriculture(p);
 }
 if(starterId===undefined){
  const made=farm.add(isCampaign?{...map.starter,width:4,depth:6}:cornPlot??map.starter);if(!made.ok)throw Error('Área inicial indisponível: '+made.reason);
  starterId=made.plot.id;env.refreshAgriculture(made.plot);
  if(soilVisit&&!saveLocked){
   const p=made.plot;
   for(let i=0;i<p.area;i++)farm.work(p.id,'plow',p.x+i%p.width,p.z+Math.floor(i/p.width),0,1,{single:true,offset:0});
   if(wetVisit){
    const points=[];
    for(let i=0;i<p.area;i++){
     const x=p.x+i%p.width,z=p.z+Math.floor(i/p.width);
     farm.work(p.id,'seed',x,z,0,1,{single:true,offset:0});
     if(x>=p.x+Math.floor(p.width/2))points.push({x,z});
    }
    farm.water(points);
   }
  }
 }
 try{
  logistics=createAgroLogistics(world,(i,type)=>logisticsBlock(i,type)||true,saveLocked?null:saveData?.logistics);
  if([...logistics.owners.keys()].some(i=>farm.contains(i)&&!isFlush(logistics.at(i).type)||world.waterAt(i)||world.land[i]!=null||world.publicRoads.mask[i]||world.protectedCells.has(i))){
   for(const i of logistics.owners.keys())world.agroSolids.delete(i);
   throw Error('Construção logística incompatível com o território.');
  }
 }catch{saveLocked=true;logistics=createAgroLogistics(world,(i,type)=>logisticsBlock(i,type)||true);}
 syncSprinklers();logisticsView=createLogisticsVisual(scene,world,logistics,earth.height);
 for(const i of logistics.owners.keys()){const p=world.coords(i);env.refreshAgriculture({x:p.x-1,z:p.z-1,width:3,depth:3});}
 if(isSandbox&&!saveLocked)earth.settleTerrain(24000);
 if(isCoop){
  visual=createAgricultureVisual(scene);refresh(farm.get(starterId));
  document.body.dataset.coop='true';coopPeer=createCoopPeer(scene);
  scene.add(camera);handTools=makeHandTools(camera);
  goHome();bind();el('hud').hidden=true;hint.hidden=true;
  openCoopLobby({joined:coopEnter});document.body.dataset.ready='true';
  requestAnimationFrame(loop);return;
 }
 if(isCampaign){
  prices=createMarketPrices({clock:()=>world.getClock(),base:goodPrice},saveLocked?null:saveData?.prices);
  campaign=createCampaign(saveLocked?null:saveData?.campaign,{prices});
  if(!saveLocked&&saveData?.board)openOrders(saveData.board);
  if(!saveLocked&&saveData?.upkeep)openUpkeep(saveData.upkeep);
  if(!saveLocked){scrapped=readScrapped(saveData?.scrapped);serviceBook=createServiceBook(saveData?.serviced);grime=createGrime(saveData?.grime,saveData?.washPaid);}
 }
 millTrial=createMillTrial({clock:()=>world.getClock(),wheat:()=>farm.baggedCrops().wheat??0,takeWheat:n=>farm.takeBags('wheat',n)},saveLocked?null:saveData?.millTrial);
 flourContract=createFlourContract(saveLocked?null:saveData?.flourContract);
 shopOrders=createShopOrders({clock:()=>world.getClock(),price:goodPrice},saveLocked?null:saveData?.shopOrders);
 syncOrderButton();
 raptorDeal=createRaptorDeal(raptorVisit?{version:1,owned:true}:saveLocked?null:saveData?.raptorDeal);
 trialStops=isCampaign?[]:chooseTrialStops(world,world.agroTradeSites);
 haul=createHaul(heavyDriveWorld('truck'),{mill:truckMill,shop:truckShop,
  traction:truckTraction,
  depots:truckDepots,stock:truckStock,names:GOODS,place:loadPlace,take:(n,k)=>isCampaign?campaign.gather(farm,k,n)&&campaign.takeProduct(k,n):millTrial.takeProduct(k,n),allowAuto:()=>!flourContract.active,prefer:wantedItem,credit:(amount,manual,k)=>{
   if(isCampaign){
    // A carga atende primeiro os pedidos do mural; o que sobra é vendido no balcão.
    const {paid:onBoard,left}=unloadToBoard(k,amount),sold=left?campaign.receiveTruckGoods(k,left):0;
    if(sold>0)recordShopOrder(k,left);
    return onBoard+sold;
   }
   const value=millTrial.receiveTruckGoods(k,amount);
   if(value>0)recordShopOrder(k,amount);
   if(value>0&&k==='flour'){flourContract.record(amount,manual);raptorDeal.record(amount,manual);syncOrderButton();}
   return value;
  }},saveLocked||!campOwned('truck')?null:saveData?.haul);
 if(!isCampaign&&haul.pose){truckMesh=createAgroTruck(scene,{item:()=>haul?.item});truckMesh.render(gradeTractor(haul.pose,'truck'),0,haul.cargo);}
 for(const stop of trialStops){
  if(isSandbox&&stop.kind==='shop'){
   if(placeMarket(roadsideMarket,saveData)){Object.assign(stop,roadsideMarket);continue;}
   if(placeMarket(stop,saveData))continue;
  }
  stop.marker=addTrialMarker(scene,stop);
 }
 const ownedMill=millTrial.state().mill;
 if(ownedMill){
  if(farm.get(ownedMill.id)&&farm.check({x:ownedMill.x,z:ownedMill.z,width:1,depth:1},true).ok)displayMill(ownedMill);
  else millTrial.returnKit();
 }
 world.starterRect=map.starter;
 const savedRunway=saveLocked?null:saveData?.airstrip;
 const offLimits=(i,x,z)=>farm.contains(i)||sandboxRoads?.strength(x,z)>0||earth.hasGround(x,z)||world.agroBlockAt(i)||onAirstrip(savedRunway,x,z)||env.agricultureBlocked(i,x,z);
 raptorTrail=isCampaign?{rocks:[]}:raptorCourse(world,map.spawn,(i,x,z)=>!offLimits(i,x,z));
 if(oldRocks){raptorTrail.rocks=oldRocks;if(oldRocks.length)raptorTrail.rockEntry={x:oldRocks[0].x,z:oldRocks[0].z-3,yaw:0};}
 const savedPadA=saveData?.compactTools?.yard,savedPadB=saveData?.largeTools?.yard;
 const clearCircuit=(i,x,z)=>!offLimits(i,x,z)&&![savedPadA,savedPadB].some(p=>p&&Math.hypot(x-p.x,z-p.z)<4.1)&&
  !raptorTrail.rocks.some(r=>Math.hypot(r.x-x,r.z-z)<r.r+.85);
 raptorCircuit=isCampaign?null:oldCourse??findRaptorCircuit(world,map.spawn,clearCircuit);
 if(isSandbox){
  sandboxCourseGround=createCourseGround(world,raptorCircuit,raptorTrail.rocks);
  if(raptorCircuit){const b=courseBounds(raptorCircuit);env.updateEarthworks(b,earth.height);env.paintSandboxRoads(b);}
  for(const r of raptorTrail.rocks)env.updateEarthworks({x:Math.floor(r.x-r.r)-1,z:Math.floor(r.z-r.r)-1,width:Math.ceil(r.r*2)+3,depth:Math.ceil(r.r*2)+3},earth.height);
 }
 const originalSolid=(i)=>{
  if(world.agroSolids.has(i))return true;
  if(i<0||!campHome&&!marketView&&!verts&&!shed)return false;
  const {x,z}=world.coords(i);
  if(verts?.blocks(x,z,true)||marketView?.blocks(x,z,true)||shed?.blocks(x,z,true))return true;
  if(!campHome)return false;
  // Driving and walking differ: only the latter can use the house doorway.
  return houseBlocks(campHome,x,z,true);
 };
 baseAgroBlock=(i)=>{if(originalSolid(i))return true;if(isSandbox||!raptorCircuit||i<0)return false;const q=world.coords(i);return circuitAt(raptorCircuit,q.x,q.z).ramp;};
 world.agroBlockAt=isWaterMap?(i,x,z)=>{
  if(baseAgroBlock(i))return true;
  if(i>=0&&demolition){const p=world.coords(i);if(demolition.blocks(x??p.x,z??p.z,.17))return true;}
  if(i<0||!riverTrial||(!isSandbox&&world.publicRoads.mask[i]))return false;
  if(x===undefined||z===undefined){const p=world.coords(i);x=p.x;z=p.z;}
  return riverTrial.depth(x,z)>.43||!!sandboxTrees?.blocks(x,z,.19,env.treePresent);
 }:baseAgroBlock;
 const vehicleLand=(trees)=>raptorTerrain({...world,waterAt:isSandbox?()=>0:world.waterAt,agroBlockAt:originalSolid},isSandbox?[]:raptorTrail.rocks,mudPatches,(x,z)=>env.blocksCamera(x,z)||!!(trees&&sandboxTrees?.blocks(x,z,.22,env.treePresent)),isSandbox?null:raptorCircuit);
 const adjustLand=land=>({...land,...(isSandbox?{
  terrainResolution:earth.resolution,
  loopGate:(...a)=>raptorLoopGate(loopCourse(),...a),loopDeck:(...a)=>raptorLoopDeck(loopCourse(),...a)
 }:{}),sample(x,z){
  const s=land.sample(x,z);
  const depth=riverTrial?.depth(x,z)??0;
  const compacted=(sandboxRoads?.strength(x,z)??0)>=.5;
  return isSandbox||earth.hasGround(x,z)||depth>0||compacted?{...s,height:s.height+earth.height(x,z),depth:isSandbox?depth:Math.max(s.depth,depth),loose:!compacted||depth>0||s.rock>.08||s.mud>.12}:s;
 }});
 bikeLand=adjustLand(vehicleLand(true));
 raptorLand=isSandbox?adjustLand(vehicleLand(false)):bikeLand;
 // UTV uses the same terrain but settled logs are round physical colliders,
 // not impassable cell-sized pillars. Standing trunks get narrow hull-only cylinders.
 utvLand=adjustLand(vehicleLand(false));
 if(sandboxTrees){
  utvLand.wheelObstacles=(x,z,r)=>[...sandboxTrees.wheelObstacles(x,z,r,env.treePresent),...env.movedStoneObstacles(x,z,r)];
  utvLand.obstacleRevision=()=>sandboxTrees.revision+env.stoneRevision;utvLand.terrainRevision=()=>earth.revision;
  raptorLand.wheelObstacles=utvLand.wheelObstacles;raptorLand.obstacleRevision=utvLand.obstacleRevision;raptorLand.terrainRevision=utvLand.terrainRevision;
 }
 if(raptorCircuit){
  circuitVisual=addRaptorCircuit(scene,raptorCircuit,useRigidRaptor);
  if(isSandbox){
   const [soil,deck,curbA,curbB,arrows,...rest]=circuitVisual.children;
   soil.visible=false;arrows.visible=false;const stakes=rest.pop();stakes.visible=false;
   // Only the real supports block a tracked tractor. The loop's entire
   // projected bounding box is not an invisible wall.
   demolition.register({id:'circuito:loop',nodes:[deck,curbA,curbB,...rest],parts:structureParts(rest),resistance:2.8,onDestroy(){raptorTerrainRevision=-1;}});
  }
  const ext=[circuitToWorld(raptorCircuit,-5,-3),circuitToWorld(raptorCircuit,33,46)];
  env.refreshAgriculture({x:Math.min(ext[0].x,ext[1].x),z:Math.min(ext[0].z,ext[1].z),width:Math.abs(ext[1].x-ext[0].x)+2,depth:Math.abs(ext[1].z-ext[0].z)+2});
 }
 if(!isSandbox)addRaptorRocks(scene,raptorTrail.rocks);
 for(const r of raptorTrail.rocks)env.refreshAgriculture({x:r.x-2,z:r.z-2,width:4,depth:4});
 raptorYard=isCampaign?null:raptorDisplaySpot(world,trialStops.find(p=>p.kind==='shop'),(i,x,z)=>!offLimits(i,x,z));
 if(raptorYard){
  addRaptorYard(scene,raptorYard);
  env.refreshAgriculture({x:raptorYard.x-4,z:raptorYard.z-4,width:8,depth:8});
  const loaded=restoreRaptor(raptorDeal.owned&&!saveLocked?saveData?.raptor:null,raptorLand,raptorYard);
  raptorDrive=createRaptorDrive(bikeLand??raptorLand,loaded.pose,loaded.mode==='2H'?'2H':'4H');raptorMesh=createRangerRaptor(scene);
  raptorLights=raptorDeal.owned&&saveData?.raptor?.headlights===true;raptorDrive.state.headlights=raptorLights;raptorMesh.render(raptorDrive.state);
  raptorDirt=createRaptorDirt(scene,raptorLand);raptorRouteVisual=createRaptorRouteVisual(scene,raptorLand);
  const oldDestination=raptorDeal.owned&&!saveLocked?raptorGoal(saveData?.raptor?.destination):null;
  if(oldDestination){
   raptorNav={...oldDestination,route:[],progress:0,arrived:false};refreshRaptorRoute();
  }
  setRaptorScreen();
 }
 compactHaul=createCompactHaul(heavyDriveWorld('compact'),saveLocked?null:saveData?.compact);
 if(compactHaul.pose){compactMesh=createCompactRig(scene);drawCompact(.04);}
 millRunning=millTrial.state().grindAt!==null;
 const runwayFree=i=>!farm.contains(i)&&!world.agroBlockAt(i);
 if(!isCampaign&&!saveLocked&&(isSandbox&&validSavedRunway(saveData?.airstrip)||airstripAvailable(world,saveData?.airstrip,runwayFree)))airstrip=saveData.airstrip;
 else if(!isCampaign)airstrip=findAirstrip(world,map.spawn,(i,x,z)=>runwayFree(i)&&!(raptorYard&&Math.hypot(x-raptorYard.x,z-raptorYard.z)<3.3)&&!raptorTrail.rocks.some(r=>Math.hypot(x-r.x,z-r.z)<r.r+.5));
 if(airstrip){
  env.refreshAgriculture(airstrip);planeMesh=createAgroPlane(scene,airstrip);
  planeState=restorePlane(saveLocked?null:saveData?.airplane,airstrip,world,clearPlaneGround,planeFloor);
  if(isSandbox){planeMesh.runway.visible=!runwayRemoved;planeMesh.runway.position.y=.045+planeFloor(airstrip.x+2,airstrip.z+2);}
  planeInvert=!saveLocked&&saveData?.planeInvert===true;planeMesh.render(planeState);
 }
 visual=createAgricultureVisual(scene,{height:isSandbox?earth.height:undefined,moisture:isWaterMap?(x,z)=>irrigation?.condition(x,z):null});refresh();
 tractor=createAgroTractor(scene);
 const parked=saveData?.tractorPose;
 tractorPose=parked&&[parked.x,parked.z,parked.yaw].every(Number.isFinite)&&canTractor(parked.x,parked.z,parked.yaw)?parked:{...map.spawn,yaw:0};
 if(!canTractor(tractorPose.x,tractorPose.z,tractorPose.yaw)){
  for(const i of world.publicRoads.spine){
   const q=world.coords(i);if(Math.hypot(q.x-map.spawn.x,q.z-map.spawn.z)>8)continue;
   if(canTractor(q.x,q.z,0)){tractorPose={...q,yaw:0};break;}
  }
 }
 const clearToolsYard=(i,x,z)=>!offLimits(i,x,z)&&!onAirstrip(airstrip,x,z)&&!circuitAt(raptorCircuit,x,z).track&&
  !(raptorYard&&Math.hypot(x-raptorYard.x,z-raptorYard.z)<4)&&
  !raptorTrail.rocks.some(r=>Math.hypot(x-r.x,z-r.z)<r.r+1.2)&&
  ![compactHaul.pose,compactHaul.trailer,haul.pose,tractorPose].some(p=>p&&Math.hypot(p.x-x,p.z-z)<2.2);
 compactYard=(!saveLocked&&restoreImplementYard(world,saveData?.compactTools))||findImplementYard(world,map.spawn,clearToolsYard);
 largeYard=isCampaign?null:(!saveLocked&&restoreImplementYard(world,saveData?.largeTools))||findImplementYard(world,map.spawn,(i,x,z)=>clearToolsYard(i,x,z)&&!(compactYard&&Math.hypot(x-compactYard.x,z-compactYard.z)<5.35));
 compactRack=createFarmImplements(world,compactYard,saveLocked?null:saveData?.compactTools,compactHaul.pose,compactHaul.attached,
  {external:(x,z)=>largeRack?.ownOccupies(x,z)??false,solid:id=>looseSolid('small:'+id),disabled:id=>fleetDamage?.broken('small:'+id)});
 largeRack=createFarmImplements(world,largeYard,saveLocked?null:saveData?.largeTools,tractorPose,false,
  {hitchOffset:.88,halfWidth:.48,solid:id=>looseSolid('big:'+id),external:(x,z)=>compactRack.ownOccupies(x,z)||trailerOccupies(compactHaul.trailer,x,z,.1),disabled:id=>fleetDamage?.broken('big:'+id)});
 for(const yard of [compactYard,largeYard])if(yard)env.refreshAgriculture({x:yard.x-4,z:yard.z-4,width:8,depth:8});
 if(!isCampaign)earth.setStand(chooseLoaderStand(world,largeYard??map.spawn,(i,x,z)=>!worksBlocked(i,x,z)&&!earth.hasGround(x,z)&&Math.hypot(tractorPose.x-x,tractorPose.z-z)>2));
 if(earth.stand&&!isCampaign){
  const q=earth.stand;
  const pad=new T.Group();pad.name='Vaga do engate da pá';pad.position.set(q.x,.026,q.z);pad.rotation.y=q.yaw;scene.add(pad);
  const path=[[-.75,-1.05],[-.75,.72],[.75,.72],[.75,-1.05],[-.75,-1.05],[0,-1.05],[0,.24],[-.25,-.15],[0,.24],[.25,-.15]];
  const material=new T.LineBasicMaterial({color:0xffd153});
  pad.add(new T.Line(new T.BufferGeometry().setFromPoints(path.map(([x,z])=>new T.Vector3(x,0,z))),material));
  const post=new T.Mesh(new T.BoxGeometry(.10,.83,.10),new T.MeshStandardMaterial({color:0xeac255}));post.position.set(.86,.415,.62);pad.add(post);
  env.refreshAgriculture({x:q.x-2,z:q.z-3,width:5,depth:8});
 }
 tractor.setLoader(!isCampaign&&earth.mounted,isCampaign?null:earth.stand);tractor.configureLoader(saveLocked?null:saveData?.loaderPose);
 if(!isCampaign&&!isCoop)installRiverTrial(saveLocked?null:saveData?.irrigation);
 refreshEarth(0,true);
 compactTools=createFarmImplementModels(scene);compactTools.render(compactRack,compactHaul.pose);
 if(isCampaign)campToolsVisible(campaign.state().tractor);
 largeTools=createFarmImplementModels(scene);largeTools.render(largeRack,tractorPose);
 implementHelper=createImplementHelper({rack:largeRack,yard:largeYard,route:routeHelper,width:world.W,depth:world.H,
  update:m=>{tractorPose={x:m.x,z:m.z,yaw:m.yaw};},save});
 const old=saveData?.combinePark;
 if(old&&farm.get(old.id)&&[old.x,old.z,old.yaw].every(Number.isFinite)&&combineFieldSpace(farm.get(old.id),old.x,old.z,old.yaw,true))combinePark=old;
 helpers=createFarmHelpers(farm,{
  worldWidth:world.W,worldDepth:world.H,
  prepareImplement:largeYard?implementHelper.service:null, ...(largeYard?{tractorCut:kind=>largeRack.cutFor(kind)}:{}),
  getDock:p=>chooseFarmDock(p,r=>farm.check(r).ok),
  canDrive:(kind,p,x,z,yaw)=>{
   // Do not drive a machine through the chassis of the one standing by.
   const other=kind==='tractor'?(helperCombine&&combinePark?combinePark:null):tractorPose;
   if(other&&Math.hypot(x-other.x,z-other.z)<1.77)return false;
   return kind==='tractor'?canTractor(x,z,yaw)&&!largeRack.movementBlock({x,z,yaw}):combineFieldSpace(p,x,z,yaw,true);
  },
  parkCandidates:(kind,p,d)=>{
   const xs=[p.x-4,p.x+p.width+3],zs=[p.z-4,p.z+p.depth+3];
   const sites=xs.flatMap(x=>zs.map(z=>({x,z})));
   const score=q=>Math.hypot(q.x-d.centerX,q.z-d.centerZ);
   sites.sort((a,b)=>kind==='tractor'?score(b)-score(a):score(a)-score(b));
   return sites.flatMap(q=>[0,Math.PI*.5,Math.PI,-Math.PI*.5].map(yaw=>({...q,yaw})));
  },
  getPose:(kind,p,itinerary)=>{
   if(kind==='tractor')return tractorPose;
   if(combinePark&&(itinerary||combinePark.id===p.id))return combinePark;
   const init=fieldVehiclePose(p,true);
   if(init&&Math.hypot(init.x-tractorPose.x,init.z-tractorPose.z)>=1.77)return init;
   for(const [x,z] of [[p.x,p.z],[p.x+p.width-1,p.z],[p.x,p.z+p.depth-1]]){
    if(Math.hypot(x-tractorPose.x,z-tractorPose.z)<1.77)continue;
    for(const yaw of [0,Math.PI*.5,Math.PI,-Math.PI*.5])if(combineFieldSpace(p,x,z,yaw,true))return {x,z,yaw};
   }
   return init??{x:p.x,z:p.z,yaw:0};
  },
  setPose:(kind,{x,z,yaw},plot)=>{
   if(kind==='tractor')tractorPose={x,z,yaw};
   else combinePark={id:plot??helpers.activeId,x,z,yaw};
  }
 });
 if(!saveLocked&&!isCampaign){helpers.load(saveData?.helpers);helpers.loadSequence(saveData?.itinerary);}
 selectedHead=headFor(saveLocked?null:saveData?.combineHeader??(cornVisit?'corn':'grain'));
 const loose=saveData?.looseGrain;
 if(!saveLocked&&loose&&[loose.x,loose.z,loose.yaw].every(Number.isFinite)&&world.idx(Math.round(loose.x),Math.round(loose.z))>=0)looseGrain=loose;
 const manual=saveData?.lastManualCombine,pmanual=manual&&farm.get(manual.id);
 if(!isCampaign&&manual&&(pmanual||manual.id===0)&&[manual.x,manual.z,manual.yaw].every(Number.isFinite)&&!helpers.itineraryRunning&&helpers.activeId===null&&
    (pmanual?combineRests(pmanual,manual.x,manual.z,manual.yaw):canCombineCross(world,manual.x,manual.z,manual.yaw))){
  lastManualCombine=manual;
  const dock=pmanual?chooseFarmDock(pmanual,r=>farm.check(r).ok):null;
  parkedManual={visual:makeCombine(dock),dock};
  parkedManual.visual.render({...gradeTractor(manual,'combine'),load:pmanual?pmanual.tank/harvestTankCapacity(pmanual):0});
  if(dock?.external)env.refreshAgriculture(dock);
 }
 if(combinePark&&helpers.itinerary()){
  const p=farm.get(combinePark.id);
  selectedHead=headFor(p?.crop);helperCombine=makeCombine(null);
  helperCombine.render({...gradeTractor(combinePark,'combine'),load:p?p.tank/harvestTankCapacity(p):0});
 }
 tractor.render(gradeTractor(tractorPose));tractor.root.visible=campOwned('tractor');
 if(isCampaign){
  const field=farm.get(starterId);
  const priorSites=saveData?.campSites;
  const validSites=priorSites&&['mill','shop','market'].every(k=>{const q=priorSites[k];return q&&Number.isInteger(q.x)&&Number.isInteger(q.z)&&world.idx(q.x,q.z)>=0&&(k==='mill'||!farm.contains(world.idx(q.x,q.z)));});
  campSites=validSites?priorSites:campaignSites(map.spawn,field??{...map.starter,width:4,depth:6},canWalk,(x,z)=>farm.check({x,z,width:1,depth:1}).ok&&
    !(compactYard&&Math.hypot(x-compactYard.x,z-compactYard.z)<4));
  if(!campSites)throw Error('Não foi possível posicionar os serviços da Campanha.');
  // O ponto de carga só ocupa o terreno depois do caminhão. Se um campo cresceu por cima, vai para outro canto.
  if(farm.contains(world.idx(campSites.mill.x,campSites.mill.z))){const spot=field&&findMillSpot(field,q=>farm.check({x:q.x,z:q.z,width:1,depth:1}).ok&&canWalk(q.x,q.z));if(spot)campSites={...campSites,mill:{x:spot.x,z:spot.z}};}
  // Saves antigos com outras máquinas já passaram dessa fase.
  campTractorTaught=saveData?.tractorTaught===true||campaign.state().combine||Object.keys(campaign.state().fleet).length>0;
  // Quem já comprou a colheitadeira passou por todas as etapas do guia.
  campGuide={done:saveData?.guide?saveData.guide.done===true:campaign.state().combine,offerSeen:saveData?.guide?.offerSeen===true};
  campArrival=filmVisit&&!saveLocked?'cinematic':freshArrival(saveData,saveLocked);campKit=introKit(saveData?.introKit,campArrival);
  if(campArrival){
   const home=saveData?.campHome;
   campHome=home&&[home.x,home.z,home.yaw,home.c,home.s].every(Number.isFinite)&&world.idx(Math.round(home.x),Math.round(home.z))>=0&&Math.abs(home.c*home.c+home.s*home.s-1)<.001?home:chooseHome(map.spawn,(x,z)=>!!world.publicRoads.mask[world.idx(x,z)],
    (x,z)=>farm.check({x,z,width:1,depth:1}).ok&&[campSites.mill,campSites.shop,campSites.market].every(q=>Math.hypot(x-q.x,z-q.z)>2)&&
      !(compactYard&&Math.hypot(x-compactYard.x,z-compactYard.z)<3.4),canWalk);
   if(campHome){
    campHomeVisual=makeCampaignHome(scene,campHome);campHomeVisual.userData.setKit(campKit);
    nightMarks=createNightMarks(scene,{toWorld:(x,z)=>localPoint(campHome,x,z),yaw:campHome.yaw,ground:trackGround,blocked:(x,z)=>!canWalk(x,z)||houseBlocks(campHome,x,z,true)||!!demolition?.blocks?.(x,z,.1),home:campHomeVisual});
    if(!isCoop)nightFigure=createNightFigure({clear:(x,z,r)=>animalClear(x,z,r)&&!houseBlocks(campHome,x,z,true),wild:(x,z)=>animalWild(x,z)&&Math.hypot(x-campHome.x,z-campHome.z)>5,open:figureOpen,view:(a,b)=>!figureHidden(figureEye.set(a.x,earth.height(a.x,a.z)+.9,a.z),b,.85),
     cover:(x,z)=>Math.min(12,...animalWoods().map(d=>Math.hypot(d.x-x,d.z-z)))},saveLocked||nightVisit?null:keepVisit||woodVisit||dawnVisit?{met:1,woke:true,last:FIGURE.first}:saveData?.figure);
    if(!isCoop)nightCaller=createNightCaller({clear:(x,z,r)=>animalClear(x,z,r)&&!houseBlocks(campHome,x,z,true),wild:(x,z)=>animalWild(x,z),open:figureOpen,view:(a,b)=>!figureHidden(figureEye.set(a.x,earth.height(a.x,a.z)+.9,a.z),b,.85),cover:(x,z)=>Math.min(12,...animalWoods().map(d=>Math.hypot(d.x-x,d.z-z)))},saveLocked||woodVisit?null:dawnVisit?{met:1,saved:1,last:CALLER.first}:saveData?.caller);
    if(!isCoop)dawn=createDawnVisit({clear:(x,z,r)=>animalClear(x,z,r)&&!houseBlocks(campHome,x,z,true),open:figureOpen,cover:(x,z)=>Math.min(12,...animalWoods().map(d=>Math.hypot(d.x-x,d.z-z)))},saveLocked||dawnVisit?null:saveData?.dawn);
    if(!isCoop)keepsake=createKeepsake(saveLocked||nightVisit||keepVisit?null:woodVisit||dawnVisit?{here:true,opened:true}:saveData?.keepsake);
    campFilm=makeArrivalScene(scene,campHome,farmerBase??=criarFazendeiro());
    env.refreshAgriculture({x:campHome.x-8,z:campHome.z-8,width:17,depth:17});
    if(campArrival!=='cinematic')campFilm.park();else requestFarmer();
   }else campArrival=null;
  }
  // Save de antes das sementes compradas: recebe o bastante para seguir de onde parou.
  if(!saveData?.campaign?.seeds&&(campKit.seeds||!campArrival))for(const crop of Object.keys(SEED_PRICES))if(crop==='wheat'||campaign.state().tractor)
   campaign.receiveSeeds(crop,Math.max(STARTER_SEEDS,farm.list().reduce((n,p)=>n+(p.crop===crop?seedNeed(p):0),0)));
  lands=createLands(world,map.starter,saveLocked?null:saveData?.lands);
  // Uso atual vale como posse: cobre saves de antes das terras.
  for(const p of farm.list())lands.claim(p);
  for(const i of logistics?.owners?.keys?.()??[])lands.claim({...world.coords(i),width:1,depth:1});
  if(campHome)lands.claim({x:Math.round(campHome.x)-2,z:Math.round(campHome.z)-2,width:5,depth:5});
  landsVisual=createLandsVisual(scene,lands);el('landsMenu').hidden=false;
  let q=saveData?.walker;
  // Save antigo com o jogador onde hoje há barril, lareira ou pilar: sai para o ponto livre mais próximo.
  if(q&&campHome&&Number.isFinite(q.x)&&Number.isFinite(q.z)&&houseBlocks(campHome,q.x,q.z))near:for(let r=.1;r<=1.2;r+=.1)for(let i=0;i<16;i++){const x=q.x+r*Math.cos(i*Math.PI/8),z=q.z+r*Math.sin(i*Math.PI/8);if(canWalk(x,z)){q={...q,x,z};break near;}}
  campWalker=q&&[q.x,q.z,q.yaw,q.pitch].every(Number.isFinite)&&canRoam(q.x,q.z)?q:campArrival==='house'?campFilm.walkStart():{...map.spawn,yaw:0,pitch:-.32};
  scene.add(camera);handTools=makeHandTools(camera);
  campMarker=new T.Mesh(new T.OctahedronGeometry(.33),new T.MeshBasicMaterial({color:0xffdf79}));
  campMarker.name='Destino da Campanha';campMarker.visible=false;scene.add(campMarker);
  // Update the saved destination only if both building and driveway fit.
  if(placeMarket(roadsideMarket,saveData)){
   campSites={...campSites,market:{...roadsideMarket}};
  }else if(roadside(campSites.market)||!placeMarket(campSites.market,saveData)){
   addCampaignCounter(scene,campSites.market,'market');
   world.agroSolids.add(world.idx(campSites.market.x,campSites.market.z));
   addTrialMarker(scene,{...campSites.market,kind:'shop'});
  }
  setupVerts(saveLocked?null:saveData);
  if(!verts){
   // All lots occupied in an older save. Preserve access to the original counter.
   addCampaignCounter(scene,campSites.shop);world.agroSolids.add(world.idx(campSites.shop.x,campSites.shop.z));
   addTrialMarker(scene,{...campSites.shop,kind:'shop'});
  }
  if(verts){
   for(const id of ['compact','trailer','combine',...Object.keys(CAMP_FLEET)])if(verts.bayPose(id)&&vertsOwned(id))verts.sell(id);
   // O pátio mudou de arrumação: quem estava parado onde hoje há uma máquina exposta volta para a própria vaga.
   const hit=p=>!!p&&!!verts.nearest(p.x,p.z,.9);
   if(campaign.state().tractor&&(hit(compactHaul.pose)||hit(compactHaul.trailer)))compactHaul.place(verts.bayPose('compact'),true);
   if(campOwned('truck')&&hit(haul.pose))haul.tow(verts.bayPose('truck'));
  }
  if(campaign.state().combine)placeCampaignCombine(field,saveLocked?null:saveData?.lastManualCombine);
  for(const p of [campSites.mill,campSites.shop,campSites.market])env.refreshAgriculture({x:p.x-1,z:p.z-1,width:3,depth:3});
  spares=createFleetSpares(scene,{model:showroomModel,level:p=>gradeTractor({...p,speed:0,steer:0},null)});
  for(const q of saveLocked?[]:readSpares(saveData?.spares,vertsOwned))spares.add(q.kind,q.pose,q.state,q.uid);
  setupImplements(saveLocked?null:saveData);
  if(verts)for(const id of IMPLEMENT_IDS)if(fabPool.items.some(i=>i.id===id))verts.sell(id);
  for(const id of Object.keys(CAMP_FLEET))if(campOwned(id))prepareCampaignVehicle(id,saveLocked?null:saveData);
  settleImplements();restockVerts(true);
  showLoadSpot();
  if(!scrapped.has('old'))parkOldTractor(saveLocked?null:saveData?.fleetPos?.old);
  if(!scrapped.has('bicycle'))parkBicycle(campHome??campSites.shop,saveLocked?null:saveData?.fleetPos?.bicycle);
  placeCampaignWell(field);placeOrderBoard();placeWorkshop();placePosts(saveLocked||postVisit||woodVisit?null:saveData?.posts);if(dawnVisit)for(const q of posts?.list??[])q.step=4;
  el('helpersMenu').hidden=true;el('mark').hidden=false;uiText(el('homePlotLabel'),'Meus campos');
  el('earthMenu').hidden=!campOwned('tractor');
  uiText(el('labVersion'),'LAB 0.1.233 · CARREIRA');uiText(el('gameModeName'),'AGRO');document.title='FABRIK Agro · Carreira';
 }
 if(isSandbox){scene.add(camera);handTools=makeHandTools(camera);}
 if(!isCampaign){
  const saved=saveLocked?null:saveData;
  parkAgroBike(map.spawn,saved?.fleetPos?.bike??saved?.labBike);
  for(const id of ['medium','tracked'])if(parkWideTractor(id,map.spawn,saved?.fleetPos?.[id])&&id==='tracked')mountFabHitch(campAux.tracked,saved?.fleetPos?.tracked);
  parkGrader(map.spawn,saved?.fleetPos?.grader);
  parkExcavator(map.spawn,saved?.fleetPos?.excavator);
  if(isSandbox)parkBackhoe(map.spawn,saved?.fleetPos?.backhoe);
  if(!isCoop)parkUTV({x:map.spawn.x+23,z:map.spawn.z+17},saved?.fleetPos?.utv);
 }
 // Restaure a posição física do Q4, inclusive se estava estacionado na versão anterior.
 const q4Saved=isSandbox&&!saveLocked?saveData?.fleetPos?.q4:null;
 const q4Yard={x:map.spawn.x+26,z:map.spawn.z-10};
 if(q4Saved)parkWideTractor('q4',q4Yard,q4Saved);
 if(isSandbox)setupVerts(saveLocked?null:saveData);
 if(isSandbox)parkBicycle(map.spawn,saveLocked?null:saveData?.fleetPos?.bicycle);
 if(isSandbox)parkMeca(map.spawn,saveLocked?null:saveData?.fleetPos?.meca);
 if(isSandbox)setupHoliday(saveLocked?null:saveData?.holiday);
 if(isSandbox){parkBucketWheel(map.spawn,saveLocked?null:saveData?.fleetPos?.bucketwheel);parkMineHauler(map.spawn,saveLocked?null:saveData?.fleetPos?.mineHauler);}
 if(!isCampaign&&campAux.medium)mountFabHitch(campAux.medium,saveLocked?null:saveData?.fleetPos?.medium);
 // O conjunto Q4 tem a própria área livre para não fechar a manobra do FABSE7.
 if(isSandbox&&(campAux.q4||parkWideTractor('q4',q4Yard,q4Saved)||parkWideTractor('q4',map.spawn,q4Saved))){
  mountFabHitch(campAux.q4,q4Saved);
 }
 const brasaSaved=isSandbox&&!saveLocked?saveData?.fleetPos?.brasa:null,brasaYard={x:map.spawn.x+26,z:map.spawn.z-24};
 if(isSandbox&&(parkWideTractor('brasa',brasaYard,brasaSaved)||parkWideTractor('brasa',map.spawn,brasaSaved)))mountFabHitch(campAux.brasa,brasaSaved);
 if(isSandbox){
  const saved=saveLocked?null:saveData?.fleetPos?.boreal;
  const yard={x:map.spawn.x+14,z:map.spawn.z-18};
  if(parkWideTractor('boreal',yard,saved)||parkWideTractor('boreal',map.spawn,saved))mountFabHitch(campAux.boreal,saved);
 }
 const natural=new T.Group();natural.name='jazidas cenográficas';scene.add(natural);
 for(const d of world.deposits)if(!isSandbox&&d.k==='wood'){
  const branch=new T.Group();natural.add(branch);makeWoodDeposit(world,d,branch);
  woodGroups.push({branch,cells:d.cells.map(world.coords)});
 }
 if(isSandbox){uiText(el('gameModeName'),'AGRO SANDBOX');document.title='FABRIK Agro Sandbox';}
 if(isWaterMap)uiText(el('labVersion'),isSandbox?'LAB 0.1.233 · '+(q4Visit?'TESTE Q4':borealVisit?'TESTE BOREAL':brasaVisit?'TESTE BRASA X6':cornVisit?'TESTE M8':handVisit?'TESTE FAZENDEIRO':'SANDBOX'):'LAB 0.1.233 · RIOS E IRRIGAÇÃO');
 // Both driveways and any saved excavations must be known before tracing the roads.
 env.finishPublicRoads(verts?{x:verts.site.x-3,z:verts.site.z+23.5}:null,sandboxSurfaces);
 syncFleetDamage();goHome();bind();save();beforeUpdate(saveForUpdate);
 if(saveLocked)announce('Save anterior protegido. Esta sessão não substituirá os dados.',null,true);
 uiText(hint,saveLocked?'Save anterior protegido. Esta sessão não substituirá os dados.':isCampaign?'Comece em Meu objetivo: da enxada ao primeiro trator.':isSandbox?'Sandbox · Use enxada ou arado em terreno livre para criar campos sem demarcar.':isWaterMap?'Rios e irrigação · Abra Terraplanagem e leve a SET7 à margem que quiser.':defaultHint);
 if(campArrival==='cinematic'){
  orbit.enabled=false;el('hud').hidden=true;hint.hidden=true;
  el('arrivalScene').hidden=false;quickMenu.hidden=true;updateArrival(0);
 }else if(campArrival==='house'){
  startWalk();
 }else if(isCampaign&&!saveLocked){if(saveData?.campaign)startWalk();else campaignGuide(true);}
 if(isSandbox&&(cornVisit||new URLSearchParams(location.search).get('visita')==='colheitadeira')&&!helpers.itineraryRunning&&helpers.activeId===null){
  const field=farm.get(lastManualCombine?.id)??farm.list()[0];
  if(field)startDrive(field.id,'harvest');
 }
 if(soilVisit&&farm.get(starterId)){
  thirdPerson=false; // Mostrar de perto o encontro do solo com a grama apenas na visita.
  const p=farm.get(starterId);
  if(wetVisit)startWalk({x:p.x+(p.width-1)/2,z:p.z+p.depth+.2,yaw:0,pitch:-.37});
  else startWalk({x:p.x+p.width+.45,z:p.z+p.depth+1.3,yaw:-.8,pitch:-.29});
 }
 // Na margem do lago, de frente para a água.
 if(swimVisit||fishVisit)startWalk({x:18.5,z:183,yaw:Math.PI/2,pitch:-.2});
 if(handVisit&&farm.get(starterId)){const p=farm.get(starterId);sandboxHandMode='harvest';startWalk({x:p.x+(p.width-1)/2,z:p.z+p.depth+1.6,yaw:0,pitch:-.2});}
 if(animalVisit||jaguarVisit){
  // Começa a poucos passos do bando, com a vista mais livre que houver.
  startWalk({x:map.spawn.x,z:map.spawn.z,yaw:0,pitch:-.2});
  if(jaguarVisit){ // no mato livre mais próximo, longe das máquinas expostas e perto de árvores
   animalPlaces=mapPlaces();let spot=null;
   for(let x=16;x<world.W-16;x+=6)for(let z=16;z<world.H-16;z+=6){
    if(!jaguarWoods(x,z))continue;
    let free=0;for(let i=0;i<12;i++)for(const r of [4,10])if(animalWild(x+Math.sin(i*Math.PI/6)*r,z+Math.cos(i*Math.PI/6)*r))free++;
    const wood=Math.min(60,...animalWoods().map(d=>Math.hypot(d.x-x,d.z-z))),cost=Math.hypot(x-map.spawn.x,z-map.spawn.z)*.4+(24-free)*12+Math.abs(wood-16)*2;
    if(!spot||cost<spot.cost)spot={cost,x,z};
   }
   if(spot)Object.assign(walk,{x:spot.x,z:spot.z});
  }
  updateAnimals(0,0);
  let best=null;const spots=[];
  for(const d of animals?.list.filter(a=>a.kind===(jaguarVisit?'jaguar':'deer'))??[])for(let i=0;i<32;i++)for(const far of jaguarVisit?[7.1,8.2]:[7,8.5]){
   const a=i*Math.PI/16,x=d.x+Math.sin(a)*far,z=d.z+Math.cos(a)*far;if(!animalWild(x,z))continue;
   // O cervo fica ao lado do fazendeiro, e a câmera atrás dele não pode cair em árvore nem máquina.
   const yaw=Math.atan2(d.x-x,-(d.z-z))+.2,s=Math.sin(yaw),c=Math.cos(yaw);let free=0,back=true;
   for(let k=0;k<4.2&&back;k+=.35)for(const side of [-.9,-.45,0,.45,.9])back&&=pedestrianClear(x-s*k+c*side,z+c*k+s*side);
   if(!back)continue;
   for(let k=.5;k<far+2;k+=.4)for(const o of [-.06,0,.06])if(canWalk(x+(d.x-x)*k/far+c*o*k,z+(d.z-z)*k/far+s*o*k))free++;
   // Da câmera até o bicho, sem tronco no meio.
   const cx=x-s*3.4,cz=z+c*3.4,l=Math.hypot(d.x-cx,d.z-cz);let hidden=0;
   for(let k=.5;k<l-.5;k+=.25)for(const o of [-.5,0,.5])if(!canWalk(cx+(d.x-cx)*k/l-(d.z-cz)*o/l,cz+(d.z-cz)*k/l+(d.x-cx)*o/l))hidden++;
   const spot={free:free/far-hidden-(far>8?.8:0),d,x,z,yaw,pitch:-.14};if(!best||spot.free>best.free)best=spot;spots.push(spot);
  }
  // Moitas não impedem a passagem, mas tapam a vista: o ponto é conferido com a câmera de verdade.
  const look=new T.Raycaster();look.params.Line.threshold=look.params.Points.threshold=.01;
  const from=new T.Vector3(),to=new T.Vector3();let open=-1;
  for(const q of spots.sort((a,b)=>b.free-a.free).slice(0,12)){
   Object.assign(walk,{x:q.x,z:q.z,yaw:q.yaw,pitch:q.pitch});applyWalkCamera();camera.updateMatrixWorld();
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));env.update(0,'inspect',{x:q.x,y:0,z:q.z},frustum,camera,{dt:0,night:0,settings,pixels:innerHeight});
   // A vegetação é a mesma malha com outra lista: os limites guardados não valem mais.
   scene.traverse(o=>{if(o.isInstancedMesh)o.boundingSphere=o.boundingBox=null;});scene.updateMatrixWorld();from.copy(camera.position);let seen=0;
   for(const h of [.2,.36])for(const o of [-.3,0,.3]){
    to.set(q.d.x+Math.cos(q.yaw)*o,earth.height(q.d.x,q.d.z)+h,q.d.z+Math.sin(q.yaw)*o).sub(from);const l=to.length();look.set(from,to.normalize());look.near=.1;look.far=l-.8;look.camera=camera;
    if(!look.intersectObjects(scene.children.filter(c=>c.visible&&c!==animalView?.root),true).length)seen++;
   }
   if(seen>open){open=seen;best=q;}if(seen===6)break;
  }
  if(best)Object.assign(walk,{x:best.x,z:best.z,yaw:best.yaw,pitch:best.pitch});
 }
 if(bicycleVisit&&campAux.bicycle)await startAux('bicycle');
 if(bikeVisit&&campAux.bike)await startAux('bike');
 if(utvVisit&&campAux.utv)await startAux('utv');
 if(raptorVisit&&raptorDrive){
  await startRaptor();
  // A visita começa na reta do looping, em 4x4: basta ligar e acelerar.
  const c=loopCourse();
  if(c&&isRaptor()){raptorDrive.select('4H');raptorDrive.relocate?.({...raptorLoopRunup(c),yaw:Math.atan2(c.dx,c.dz)});raptorMesh.render(raptorDrive.state);syncRaptorCab();applyTractorCamera(.016,true);}
 }
 if(compactVisit)startCompact();
 if(workshopVisit&&shed){
  if(campArrival==='cinematic')finishArrival();
  if(campArrival==='house'){
   // Partida de teste: um UTV, um trator médio e o trator velho já parados no pátio, cobertos de barro.
   campKit.tools=campKit.seeds=true;campHomeVisual?.userData.setKit(campKit);campArrival='farm';setGuide(false);
   campaign.receiveBonus(FIRST_TRACTOR_PRICE+CAMP_FLEET.utv.price+CAMP_FLEET.medium.price);if(campaign.buy(()=>!!compactHaul.ensure(null,campSites.shop,campTractorSpace))){compactMesh??=createCompactRig(scene);campToolsVisible(true);drawCompact(.04);}
   const spot=(x,z)=>({...shed.at(x,z),yaw:shed.yaw});
   campaign.buyVehicle('utv',()=>prepareCampaignVehicle('utv',null,spot(6.72,.4)));campaign.buyVehicle('medium',()=>prepareCampaignVehicle('medium',null,spot(4.2,5)));grime.set('utv',.95);grime.set('medium',.7);campaign.receiveBonus(500);grime.set('old',.5);
   if(campAux.old){campAux.old.pose=spot(6.9,5);drawAux(campAux.old,0,0);}
   save();
  }
  if(walk)leave();startWalk({...shed.at(1.2,6.3),yaw:-shed.yaw-.12,pitch:-.03});
 }
 if(woodVisit&&campHome){
  if(campArrival==='cinematic')finishArrival();
  if(campArrival==='house'){campKit.tools=campKit.seeds=true;campHomeVisual?.userData.setKit(campKit);campArrival='farm';setGuide(false);}
  if(walk)leave();startWalk({x:101,z:124,yaw:-2.5,pitch:-.03});
 }
 if((nightVisit||keepVisit||dawnVisit)&&campHome){
  if(campArrival==='cinematic')finishArrival();
  if(campArrival==='house'){campKit.tools=campKit.seeds=true;campHomeVisual?.userData.setKit(campKit);campArrival='farm';setGuide(false);}
  if(walk)leave();startWalk({...localPoint(campHome,BEDSIDE.x,BEDSIDE.z),yaw:-campHome.yaw-1.2,pitch:-.05});if(keepVisit&&walk)faceKeep();
  if(dawnVisit){sleeping={t:.9,done:false};el('sleepFade').hidden=false;}
 }
 if(postVisit&&posts?.list.length){
  if(campArrival==='cinematic')finishArrival();
  if(campArrival==='house'){campKit.tools=campKit.seeds=true;campHomeVisual?.userData.setKit(campKit);campArrival='farm';setGuide(false);}
  const q=posts.list[0],[x,z]=[[0,3],[3,0],[-3,0],[0,-3]].map(([a,b])=>[q.x+a,q.z+b]).find(([a,b])=>canWalk(a,b))??[q.x,q.z+2];
  if(walk)leave();startWalk({x,z,yaw:Math.atan2(q.x-x,-(q.z-z)),pitch:-.05});
 }
 if(boardVisit&&boardView){
  if(campArrival==='cinematic')finishArrival();
  if(campArrival==='house'){
   campKit.tools=campKit.seeds=true;campHomeVisual?.userData.setKit(campKit);campArrival='farm';setGuide(false);
   campaign.receiveBonus(FIRST_TRACTOR_PRICE);if(campaign.buy(()=>!!compactHaul.ensure(null,campSites.shop,campTractorSpace))){compactMesh??=createCompactRig(scene);campToolsVisible(true);drawCompact(.04);}
   for(const k of ['flour','cornmeal','oil'])campaign.receiveProduct(k,40);
  }
  const q=boardView.site;if(walk)leave();startWalk({x:q.x-.6,z:q.z+3.4,yaw:.16,pitch:-.05});
 }
 if(q4Visit&&campAux.q4)await startAux('q4');
 if(trackedVisit&&campAux.tracked)await startAux('tracked');
 if(borealVisit&&campAux.boreal){
  await startAux('boreal');
  if(mode==='boreal'&&tractorCam){
   tractorCam.showBoreal=true;tractorCam.orbit=2.56;
   if(launch.get("camera")==="cabine")toggleTractorCamera();
   applyTractorCamera(0,true);
  }
 }
 if(brasaVisit&&campAux.brasa)await startAux('brasa');
 if(isSandbox&&marketView&&new URLSearchParams(location.search).get('visita')==='mercado'){
  const {x,z}=marketView.root.position;
  viewAt(x,z,12);
  startWalk({x,z:z+5.65,yaw:0,pitch:.11});
 }
 if(vertsVisit&&verts)viewVerts();
 if(roadVisit){
  orbit.target.set(16.7,0,26);camera.position.set(19,4,31);
  orbit.update();uiText(hint,'Estrada de chão · Arraste para explorar ou escolha Caminhar no menu.');
 }
 world.releaseRetired();env.releaseGlade();document.body.dataset.ready='true';title?.ready();requestAnimationFrame(loop);
}
bindAgroFullscreen(document,el('fullscreen'));
startTitle();
boot().catch(e=>{console.error(e);title.fail('Não foi possível abrir o FABRIK Agro. '+e.message);uiText(hint,'Não foi possível abrir o FABRIK Agro. '+e.message);});
