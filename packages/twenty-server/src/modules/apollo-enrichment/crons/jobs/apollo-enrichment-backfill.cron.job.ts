import { Process } from 'src/engine/core-modules/message-queue/decorators/process.decorator';
import { Processor } from 'src/engine/core-modules/message-queue/decorators/processor.decorator';
import { InjectMessageQueue } from 'src/engine/core-modules/message-queue/decorators/message-queue.decorator';
import { MessageQueue } from 'src/engine/core-modules/message-queue/message-queue.constants';
import { MessageQueueService } from 'src/engine/core-modules/message-queue/services/message-queue.service';

@Processor(MessageQueue.cronQueue)
export class ApolloEnrichmentBackfillCronJob {
  constructor(
    @InjectMessageQueue(MessageQueue.cronQueue)
    private readonly messageQueueService: MessageQueueService,
  ) {}

  @Process(ApolloEnrichmentBackfillCronJob.name)
  async handle(): Promise<void> {
    // Existing installations may still have the former schedule in Redis.
    await this.messageQueueService.removeCron({
      jobName: ApolloEnrichmentBackfillCronJob.name,
    });
  }
}
