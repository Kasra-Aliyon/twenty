import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SecureHttpClientModule } from 'src/engine/core-modules/secure-http-client/secure-http-client.module';
import { TwentyConfigModule } from 'src/engine/core-modules/twenty-config/twenty-config.module';
import { WorkspaceEntity } from 'src/engine/core-modules/workspace/workspace.entity';
import { WorkspaceDataSourceModule } from 'src/engine/workspace-datasource/workspace-datasource.module';
import { ApolloEnrichmentWebhookController } from 'src/modules/apollo-enrichment/controllers/apollo-enrichment-webhook.controller';
import { ApolloEnrichmentBackfillCronJob } from 'src/modules/apollo-enrichment/crons/jobs/apollo-enrichment-backfill.cron.job';
import { ApolloEnrichPersonJob } from 'src/modules/apollo-enrichment/jobs/apollo-enrich-person.job';
import { ApolloEnrichmentResolver } from 'src/modules/apollo-enrichment/resolvers/apollo-enrichment.resolver';
import { ApolloClientService } from 'src/modules/apollo-enrichment/services/apollo-client.service';
import { ApolloEnrichmentMapperService } from 'src/modules/apollo-enrichment/services/apollo-enrichment-mapper.service';
import { ApolloEnrichmentService } from 'src/modules/apollo-enrichment/services/apollo-enrichment.service';

@Module({
  imports: [
    SecureHttpClientModule,
    TwentyConfigModule,
    WorkspaceDataSourceModule,
    TypeOrmModule.forFeature([WorkspaceEntity]),
  ],
  controllers: [ApolloEnrichmentWebhookController],
  providers: [
    ApolloClientService,
    ApolloEnrichmentService,
    ApolloEnrichmentMapperService,
    ApolloEnrichPersonJob,
    ApolloEnrichmentBackfillCronJob,
    ApolloEnrichmentResolver,
  ],
  exports: [ApolloEnrichmentService],
})
export class ApolloEnrichmentModule {}
