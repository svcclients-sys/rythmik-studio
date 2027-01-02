import { Composition } from "remotion";
import { FPS, RumbaNdombolo, TOTAL_FRAMES } from "./RumbaNdombolo";
import { FerreGola, FERRE_FRAMES } from "./episodes/ferre-gola/FerreGola";
import { Sokola, SOKOLA_FRAMES } from "./episodes/sokola/Sokola";
import { FallyNoel, FALLY_NOEL_FRAMES } from "./episodes/fally-noel/FallyNoel";
import { FallyIng, FALLY_ING_FRAMES } from "./episodes/fally-ing/FallyIng";
import { FallyFilles, FALLY_FILLES_FRAMES } from "./episodes/fally-filles/FallyFilles";
import { FallySaga, FALLY_SAGA_FRAMES } from "./episodes/fally-saga/FallySaga";
import { Top10, TOP10_FRAMES } from "./episodes/top10/Top10";
import { FerreBillet, FERRE_BILLET_FRAMES } from "./episodes/ferre-billet/FerreBillet";
import { FallyJnqt, FALLY_JNQT_FRAMES } from "./episodes/fally-jnqt/FallyJnqt";
import { PolBoobaSinikIllu, POL_BOOBA_SINIK_ILLU_FRAMES } from "./episodes/pol-booba-sinik/Illustre";
import { IndManager, IND_MANAGER_FRAMES } from "./episodes/ind-manager/Episode";
import { ProtoCinema, PROTO_CINEMA_FRAMES } from "./episodes/proto-cinema/Proto";
import { IndManagerCine, IND_MANAGER_CINE_FRAMES } from "./episodes/ind-manager-cine/Episode";
import { IndDiamantCine, IND_DIAMANT_CINE_FRAMES } from "./episodes/ind-diamant-cine/Episode";
import { IndDroitsCine, IND_DROITS_CINE_FRAMES } from "./episodes/ind-droits-cine/Episode";
import { IndEquipeCine, IND_EQUIPE_CINE_FRAMES } from "./episodes/ind-equipe-cine/Episode";
import { IndStreamCine, IND_STREAM_CINE_FRAMES } from "./episodes/ind-stream-cine/Episode";
import { IndZeroCine, IND_ZERO_CINE_FRAMES } from "./episodes/ind-zero-cine/Episode";
import { IndAvanceCine, IND_AVANCE_CINE_FRAMES } from "./episodes/ind-avance-cine/Episode";
import { IndConcertCine, IND_CONCERT_CINE_FRAMES } from "./episodes/ind-concert-cine/Episode";
import { IndPatrimoineCine, IND_PATRIMOINE_CINE_FRAMES } from "./episodes/ind-patrimoine-cine/Episode";
import { IndCatalogueCine, IND_CATALOGUE_CINE_FRAMES } from "./episodes/ind-catalogue-cine/Episode";
import { CourtZero, COURT_ZERO_FRAMES } from "./episodes/court-zero/Episode";
import { CourtAvance, COURT_AVANCE_FRAMES } from "./episodes/court-avance/Episode";
import { CourtMille, COURT_MILLE_FRAMES } from "./episodes/court-mille/Episode";
import { CourtVendredi, COURT_VENDREDI_FRAMES } from "./episodes/court-vendredi/Episode";
import { V4Sample60, V4_SAMPLE_60_FRAMES } from "./episodes/v4-sample-60/Episode";
import { V4Sample30, V4_SAMPLE_30_FRAMES } from "./episodes/v4-sample-30/Episode";
import { PubPreview } from "./episodes/v4-pub-preview/Preview";
import { GjRome60, GJ_ROME_60_FRAMES } from "./episodes/gj-rome-60/Episode";
import { GjRome30, GJ_ROME_30_FRAMES } from "./episodes/gj-rome-30/Episode";
import { RomeRef30, ROME_REF_30_FRAMES } from "./episodes/rome-ref-30/Episode";
import { ProMontero, PRO_MONTERO_FRAMES } from "./episodes/pro-montero/Episode";
import { ProRiches, PRO_RICHES_FRAMES } from "./episodes/pro-riches/Episode";
import { ProDroits, PRO_DROITS_FRAMES } from "./episodes/pro-droits/Episode";
import { ProJayZ, PRO_JAYZ_FRAMES } from "./episodes/pro-jayz/Episode";
import { AutoCodeNoir, AUTO_CODENOIR_FRAMES } from "./episodes/auto-20261226-codenoir/Episode";
import { AutoOrelsan, AUTO_ORELSAN_FRAMES } from "./episodes/auto-20261228-orelsan/Episode";
import { AutoTupac, AUTO_TUPAC_FRAMES } from "./episodes/auto-20261229-tupac/Episode";
import { AutoRoaming, AUTO_ROAMING_FRAMES } from "./episodes/auto-20261229-roaming/Episode";
import { AutoBooba, AUTO_BOOBA_FRAMES } from "./episodes/auto-20261230-booba/Episode";
import { AutoAlbums, AUTO_ALBUMS_FRAMES } from "./episodes/auto-20270102-albums/Episode";
import { AutoBagage, AUTO_BAGAGE_FRAMES } from "./episodes/auto-20261226-bagage/Episode";
import { ProRetard, PRO_RETARD_FRAMES } from "./episodes/pro-retard/Episode";
import { PiloteRome30, PILOTE_ROME_30_FRAMES } from "./episodes/pilote-rome-30/Episode";
import { PolSch, POL_SCH_FRAMES } from "./episodes/pol-sch/Episode";
import { PolBoobaRnboi, POL_BOOBA_RNBOI_FRAMES } from "./episodes/pol-booba-rnboi/Episode";
import { PolBoobaSinik, POL_BOOBA_SINIK_FRAMES } from "./episodes/pol-booba-sinik/Episode";
import { PolKoffi, POL_KOFFI_FRAMES } from "./episodes/pol-koffi/Episode";
import { PolRapVote, POL_RAP_VOTE_FRAMES } from "./episodes/pol-rap-vote/Episode";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="RumbaNdombolo" component={RumbaNdombolo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
      <Composition id="FerreGola" component={FerreGola} durationInFrames={FERRE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Sokola" component={Sokola} durationInFrames={SOKOLA_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FallyNoel" component={FallyNoel} durationInFrames={FALLY_NOEL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FallyIng" component={FallyIng} durationInFrames={FALLY_ING_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FallyFilles" component={FallyFilles} durationInFrames={FALLY_FILLES_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FallySaga" component={FallySaga} durationInFrames={FALLY_SAGA_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Top10" component={Top10} durationInFrames={TOP10_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FerreBillet" component={FerreBillet} durationInFrames={FERRE_BILLET_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FallyJnqt" component={FallyJnqt} durationInFrames={FALLY_JNQT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PolBoobaSinikIllu" component={PolBoobaSinikIllu} durationInFrames={POL_BOOBA_SINIK_ILLU_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="IndManager" component={IndManager} durationInFrames={IND_MANAGER_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProtoIvoire" component={ProtoCinema} durationInFrames={PROTO_CINEMA_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "ivoire" as const }} />
      <Composition id="ProtoNuit" component={ProtoCinema} durationInFrames={PROTO_CINEMA_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="ProtoSable" component={ProtoCinema} durationInFrames={PROTO_CINEMA_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "sable" as const }} />
      <Composition id="IndManagerCine" component={IndManagerCine} durationInFrames={IND_MANAGER_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndDiamantCine" component={IndDiamantCine} durationInFrames={IND_DIAMANT_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndDroitsCine" component={IndDroitsCine} durationInFrames={IND_DROITS_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndEquipeCine" component={IndEquipeCine} durationInFrames={IND_EQUIPE_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndStreamCine" component={IndStreamCine} durationInFrames={IND_STREAM_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndZeroCine" component={IndZeroCine} durationInFrames={IND_ZERO_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndAvanceCine" component={IndAvanceCine} durationInFrames={IND_AVANCE_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndConcertCine" component={IndConcertCine} durationInFrames={IND_CONCERT_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndPatrimoineCine" component={IndPatrimoineCine} durationInFrames={IND_PATRIMOINE_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="IndCatalogueCine" component={IndCatalogueCine} durationInFrames={IND_CATALOGUE_CINE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="CourtZero" component={CourtZero} durationInFrames={COURT_ZERO_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="CourtAvance" component={CourtAvance} durationInFrames={COURT_AVANCE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="CourtMille" component={CourtMille} durationInFrames={COURT_MILLE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="CourtVendredi" component={CourtVendredi} durationInFrames={COURT_VENDREDI_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="V4Sample60" component={V4Sample60} durationInFrames={V4_SAMPLE_60_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="V4Sample30" component={V4Sample30} durationInFrames={V4_SAMPLE_30_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "ivoire" as const }} />
      <Composition id="PubPreview" component={PubPreview} durationInFrames={60} fps={30} width={1080} height={1920} />
      <Composition id="GjRome60" component={GjRome60} durationInFrames={GJ_ROME_60_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "sable" as const }} />
      <Composition id="RomeRef30" component={RomeRef30} durationInFrames={ROME_REF_30_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProMontero" component={ProMontero} durationInFrames={PRO_MONTERO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProRiches" component={ProRiches} durationInFrames={PRO_RICHES_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProDroits" component={ProDroits} durationInFrames={PRO_DROITS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProJayZ" component={ProJayZ} durationInFrames={PRO_JAYZ_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoCodeNoir" component={AutoCodeNoir} durationInFrames={AUTO_CODENOIR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoOrelsan" component={AutoOrelsan} durationInFrames={AUTO_ORELSAN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoTupac" component={AutoTupac} durationInFrames={AUTO_TUPAC_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoRoaming" component={AutoRoaming} durationInFrames={AUTO_ROAMING_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoBooba" component={AutoBooba} durationInFrames={AUTO_BOOBA_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoAlbums" component={AutoAlbums} durationInFrames={AUTO_ALBUMS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AutoBagage" component={AutoBagage} durationInFrames={AUTO_BAGAGE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProRetard" component={ProRetard} durationInFrames={PRO_RETARD_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GjRome30" component={GjRome30} durationInFrames={GJ_ROME_30_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ variant: "nuit" as const }} />
      <Composition id="PiloteRome30" component={PiloteRome30} durationInFrames={PILOTE_ROME_30_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PolSch" component={PolSch} durationInFrames={POL_SCH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PolBoobaRnboi" component={PolBoobaRnboi} durationInFrames={POL_BOOBA_RNBOI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PolBoobaSinik" component={PolBoobaSinik} durationInFrames={POL_BOOBA_SINIK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PolKoffi" component={PolKoffi} durationInFrames={POL_KOFFI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PolRapVote" component={PolRapVote} durationInFrames={POL_RAP_VOTE_FRAMES} fps={30} width={1080} height={1920} />
    </>
  );
};
